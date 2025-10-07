import { PrismaClient, TheftReport, Vehicle, VehicleOwner } from "../../generated/prisma";
import { createClient } from "redis";
import { TheftConfirmationEmailService } from "../services/theft-mail.service";

const DEFAULT_EXPIRATION = 60 * 2;
const prisma = new PrismaClient();
const theftConfirmationEmailService = new TheftConfirmationEmailService();

const redis = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6381'
});
redis.connect().catch(err => {
    console.error("Failed to connect to Redis:", err);
});

export class TheftModel {
    // Helper method to clear all theft-related caches
    private async clearTheftCaches(vehicleId?: string, ownerId?: string): Promise<void> {
        const keysToDelete = ['theftReports'];

        if (vehicleId) {
            keysToDelete.push(`theftReport:vehicle:${vehicleId}`);
        }

        if (ownerId) {
            keysToDelete.push(`theftReport:owner:${ownerId}`);
        }

        await Promise.all(keysToDelete.map(key => redis.del(key)));
    }

    // Helper method to clear all VIN-related caches for a vehicle
    private async clearVehicleTheftCaches(vin: string): Promise<void> {
        const keysToDelete = [
            `theftReport:vin:${vin}`,
            `theftReport:vehicle:${vin}`
        ];
        await Promise.all(keysToDelete.map(key => redis.del(key)));
    }

    async createTheftReport(data: TheftReport): Promise<TheftReport | string> {
        try {
            console.log('Creating theft report with data:', data);

            // Use consistent method to check if vehicle is already reported
            const isVehicleAlreadyReported = await this.isVehicleAlreadyReportedTheft(data.vehicleID as string);
            if (isVehicleAlreadyReported) {
                return 'vehicle_already_reported';
            }

            const theftReport = await prisma.theftReport.create({
                data: {
                    ...data,
                    expiresAt: new Date(Date.now() + (7 * 24 * 60 * 60 * 1000))
                },
                include: {
                    owner: true,
                    vehicle: true,
                }
            });

            console.log('Theft report created:', theftReport);

            // If vehicle has an owner, connect it and send email
            if (theftReport.vehicle?.owner_id) {
                const updatedData = await prisma.theftReport.update({
                    where: { id: theftReport.id },
                    data: {
                        owner: {
                            connect: { id: theftReport.vehicle.owner_id }
                        }
                    },
                    include: {
                        owner: true,
                        vehicle: true,
                    }
                });

                const vehicleData = updatedData.vehicle as Vehicle;
                const ownerDetails = updatedData.owner as VehicleOwner;

                try {
                    await theftConfirmationEmailService.sendTheftConfirmationEmail(updatedData, ownerDetails, vehicleData);
                } catch (emailError) {
                    console.error('Failed to send theft confirmation email:', emailError);
                }

                // Cache the updated report
                await redis.setEx(`theftReport:${updatedData.id}`, DEFAULT_EXPIRATION, JSON.stringify(updatedData));

                // Clear aggregate caches to ensure fresh data on next fetch

                updatedData.vehicleID && await this.clearTheftCaches(updatedData?.vehicleID, updatedData.ownerID || undefined);
                if (updatedData.vehicle?.vin) {
                    await this.clearVehicleTheftCaches(updatedData.vehicle.vin);
                }

                return updatedData;
            } else {
                // Cache the original report
                await redis.setEx(`theftReport:${theftReport.id}`, DEFAULT_EXPIRATION, JSON.stringify(theftReport));

                // Clear aggregate caches
                theftReport.vehicleID && await this.clearTheftCaches(theftReport.vehicleID, theftReport.ownerID || undefined);
                if (theftReport.vehicle?.vin) {
                    await this.clearVehicleTheftCaches(theftReport.vehicle.vin);
                }

                return theftReport;
            }
        } catch (error) {
            const prismaError = error as { code?: string; message?: string };
            console.error("Prisma create error:", prismaError);
            console.error("Error code:", prismaError.code);
            console.error("Error message:", prismaError.message);
            throw error;
        }
    }

    async getAllTheftReports(): Promise<TheftReport[]> {
        try {
            const cacheKey = 'theftReports';
            const cachedReports = await redis.get(cacheKey);
            if (cachedReports) {
                console.log("Returning cached theft reports");
                return JSON.parse(cachedReports);
            }

            const theftReports = await prisma.theftReport.findMany({
                include: {
                    owner: true,
                    vehicle: true,
                }
            });

            console.log("Retrieved theft reports from database:", theftReports.length);

            // Always cache the result
            await redis.setEx(cacheKey, DEFAULT_EXPIRATION, JSON.stringify(theftReports));
            return theftReports;
        } catch (error) {
            console.error("Error in getAllTheftReports:", error);
            throw error;
        }
    }

    async getTheftReportById(id: string): Promise<TheftReport | null> {
        try {
            const cacheKey = `theftReport:${id}`;
            const cachedReport = await redis.get(cacheKey);
            if (cachedReport) {
                console.log("Returning cached theft report for ID:", id);
                return JSON.parse(cachedReport);
            }

            console.log("No cached data found, querying database for theft report ID:", id);
            const theftReport = await prisma.theftReport.findUnique({
                where: { id },
                include: {
                    owner: true,
                    vehicle: true,
                }
            });

            if (!theftReport) {
                return null;
            }

            await redis.setEx(cacheKey, DEFAULT_EXPIRATION, JSON.stringify(theftReport));
            return theftReport;
        } catch (error) {
            console.error("Error in getTheftReportById:", error);
            throw error;
        }
    }

    async updateTheftReport(id: string, data: Partial<TheftReport>): Promise<TheftReport | null> {
        try {
            // Get current report to know which caches to clear
            const currentReport = await prisma.theftReport.findUnique({
                where: { id },
                include: { vehicle: true }
            });

            if (!currentReport) {
                throw new Error(`Theft report with ID ${id} not found.`);
            }

            const theftReport = await prisma.theftReport.update({
                where: { id },
                data,
                include: {
                    owner: true,
                    vehicle: true,
                }
            });

            // Update individual cache
            const cacheKey = `theftReport:${id}`;
            await redis.setEx(cacheKey, DEFAULT_EXPIRATION, JSON.stringify(theftReport));

            // Clear aggregate caches
            theftReport.vehicleID && await this.clearTheftCaches(theftReport.vehicleID, theftReport.ownerID || undefined);
            if (theftReport.vehicle?.vin) {
                await this.clearVehicleTheftCaches(theftReport.vehicle.vin);
            }

            return theftReport;
        } catch (error) {
            console.error("Error in updateTheftReport:", error);
            throw error;
        }
    }

    async deleteTheftReport(id: string): Promise<TheftReport | null> {
        try {
            // Get current report to know which caches to clear
            const currentReport = await prisma.theftReport.findUnique({
                where: { id },
                include: { vehicle: true }
            });

            if (!currentReport) {
                throw new Error(`Theft report with ID ${id} not found.`);
            }

            const theftReport = await prisma.theftReport.delete({
                where: { id },
                include: {
                    owner: true,
                    vehicle: true,
                }
            });

            // Clear individual cache
            await redis.del(`theftReport:${id}`);

            // Clear aggregate caches
            currentReport.vehicleID && await this.clearTheftCaches(currentReport.vehicleID, currentReport.ownerID || undefined);
            if (currentReport.vehicle?.vin) {
                await this.clearVehicleTheftCaches(currentReport.vehicle.vin);
            }

            return theftReport;
        } catch (error) {
            console.error("Error in deleteTheftReport:", error);
            throw error;
        }
    }

    async getTheftReportsByVIN(vin: string): Promise<TheftReport[]> {
        try {
            const cacheKey = `theftReport:vin:${vin}`;
            const cachedReport = await redis.get(cacheKey);
            if (cachedReport) {
                console.log('Returning cached theft reports for VIN:', vin);
                return JSON.parse(cachedReport);
            }

            console.log('No cached data found, querying database for theft reports for VIN:', vin);
            const theftReports = await prisma.theftReport.findMany({
                where: { vehicle: { vin } },
                include: {
                    owner: true,
                    vehicle: true,
                }
            });

            console.log('Retrieved theft reports for VIN:', theftReports.length);

            // Always cache the result
            await redis.setEx(cacheKey, DEFAULT_EXPIRATION, JSON.stringify(theftReports));
            return theftReports;
        } catch (error) {
            console.error("Error in getTheftReportsByVIN:", error);
            throw error;
        }
    }

    async getTheftReportByOwnerID(ownerId: string): Promise<TheftReport[]> {
        try {
            const cacheKey = `theftReport:owner:${ownerId}`;
            const cachedReport = await redis.get(cacheKey);
            if (cachedReport) {
                console.log('Returning cached theft reports for owner:', ownerId);
                return JSON.parse(cachedReport);
            }

            console.log('No cached data found, querying database for theft reports for owner:', ownerId);
            const theftReports = await prisma.theftReport.findMany({
                where: { ownerID: ownerId },
                include: {
                    owner: true,
                    vehicle: true,
                }
            });

            // Always cache the result
            await redis.setEx(cacheKey, DEFAULT_EXPIRATION, JSON.stringify(theftReports));
            return theftReports;
        } catch (error) {
            console.error("Error in getTheftReportByOwnerID:", error);
            throw error;
        }
    }

    // Removed getVehicleByVIN as it duplicates getTheftReportsByVIN functionality

    async isVehicleAlreadyReportedTheft(vehicleId: string): Promise<boolean> {
        try {
            const cacheKey = `theftReport:vehicle:${vehicleId}:active`;
            const cachedReport = await redis.get(cacheKey);
            if (cachedReport !== null) {
                console.log('Returning cached active theft status for vehicle:', vehicleId);
                return JSON.parse(cachedReport);
            }

            console.log('No cached data found, querying database for active theft reports for vehicle:', vehicleId);
            const theftReports = await prisma.theftReport.findMany({
                where: {
                    AND: [
                        { vehicleID: vehicleId },
                        { status: { in: ['PENDING', 'CONFIRMED', 'REPORTED'] } }
                    ]
                },
            });

            const hasActiveReports = theftReports.length > 0;

            // Cache the boolean result
            await redis.setEx(cacheKey, DEFAULT_EXPIRATION, JSON.stringify(hasActiveReports));
            return hasActiveReports;
        } catch (error) {
            console.error("Error in isVehicleAlreadyReportedTheft:", error);
            throw error;
        }
    }

    async confirmTheft(theftReportId: string, data: Partial<TheftModel>): Promise<TheftReport> {
        try {
            console.log('Confirming theft report with ID:', theftReportId);

            // Get current report to know which caches to clear
            const currentReport = await prisma.theftReport.findUnique({
                where: { id: theftReportId },
                include: { vehicle: true }
            });

            if (!currentReport) {
                throw new Error("Theft report not found");
            }

            const response = await prisma.theftReport.update({
                where: { id: theftReportId },
                data: {
                    ...data,
                    status: 'CONFIRMED',
                    confirmedAt: new Date(),
                    confirmedByOwner: true,
                },
                include: {
                    owner: true,
                    vehicle: true,
                }
            });

            // Update individual cache
            await redis.setEx(`theftReport:${theftReportId}`, DEFAULT_EXPIRATION, JSON.stringify(response));

            // Clear aggregate caches
            response.vehicleID && await this.clearTheftCaches(response.vehicleID, response.ownerID || undefined);
            if (response.vehicle?.vin) {
                await this.clearVehicleTheftCaches(response.vehicle.vin);
            }

            // Clear active status cache since status changed
            await redis.del(`theftReport:vehicle:${response.vehicleID}:active`);

            return response;
        } catch (error) {
            const prismaError = error as { code?: string; message?: string };
            console.error("Prisma update error:", prismaError);
            console.error("Error code:", prismaError.code);
            console.error("Error message:", prismaError.message);
            throw error;
        }
    }

    async rejectTheft(theftReportId: string): Promise<TheftReport> {
        try {
            console.log('Rejecting theft report with ID:', theftReportId);

            // Get current report to know which caches to clear
            const currentReport = await prisma.theftReport.findUnique({
                where: { id: theftReportId },
                include: { vehicle: true }
            });

            if (!currentReport) {
                throw new Error("Theft report not found");
            }

            const response = await prisma.theftReport.update({
                where: { id: theftReportId },
                data: {
                    status: 'REJECTED',
                    confirmedAt: new Date(),
                    confirmedByOwner: false
                },
                include: {
                    owner: true,
                    vehicle: true,
                }
            });

            // Update individual cache
            await redis.setEx(`theftReport:${theftReportId}`, DEFAULT_EXPIRATION, JSON.stringify(response));

            // Clear aggregate caches
            response.vehicleID && await this.clearTheftCaches(response.vehicleID, response.ownerID || undefined);
            if (response.vehicle?.vin) {
                await this.clearVehicleTheftCaches(response.vehicle.vin);
            }

            // Clear active status cache since status changed
            await redis.del(`theftReport:vehicle:${response.vehicleID}:active`);

            return response;
        } catch (error) {
            const prismaError = error as { code?: string; message?: string };
            console.error("Prisma update error:", prismaError);
            console.error("Error code:", prismaError.code);
            console.error("Error message:", prismaError.message);
            throw error;
        }
    }
}