import { PrismaClient, OwnershipHistory, VehicleOwner } from "../../generated/prisma";
import { createClient } from "redis";

const DEFAULT_EXPIRATION = 60 * 60 * 1;
const prisma = new PrismaClient();

const redis = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6381'
});
redis.connect().catch(err => {
    console.error("Failed to connect to Redis:", err);
});

export class OwnerModel {
    // Helper method to clear all ownership history related caches
    private async clearOwnershipHistoryCaches(vehicleVin?: string): Promise<void> {
        const keysToDelete = ['ownershipHistories'];
        if (vehicleVin) {
            keysToDelete.push(`ownershipHistory:${vehicleVin}`);
        }
        await Promise.all(keysToDelete.map(key => redis.del(key)));
    }

    // Helper method to clear all owner related caches
    private async clearOwnerCaches(): Promise<void> {
        await redis.del('allowners');
    }

    async createOwnershipHistory(data: Omit<OwnershipHistory, 'id'>): Promise<OwnershipHistory> {
        try {
            const res = await prisma.ownershipHistory.create({
                data,
                include: {
                    owner: true,
                    vehicle: true,
                },
            });

            // Cache the individual record
            const cacheKey = `ownershipHistory:${res.id}`;
            await redis.setEx(cacheKey, DEFAULT_EXPIRATION, JSON.stringify(res));

            // Clear aggregate caches to ensure fresh data on next fetch
            await this.clearOwnershipHistoryCaches(res.vehicle_vin);

            return res;
        } catch (error) {
            const prismaError = error as { code?: string; message?: string };
            console.error("Prisma create error:", prismaError);
            console.error("Error code:", prismaError.code);
            console.error("Error message:", prismaError.message);
            throw error;
        }
    }

    async getOwnershipHistoryById(id: string): Promise<OwnershipHistory | null> {
        const cacheKey = `ownershipHistory:${id}`;
        const cachedData = await redis.get(cacheKey);
        
        if (cachedData) {
            console.log("Returning cached ownership history for ID:", id);
            return JSON.parse(cachedData);
        }

        // FIX: Added missing await
        const response = await prisma.ownershipHistory.findUnique({
            where: { id },
            include: {
                owner: true,
                vehicle: true,
            },
        });

        if (!response) {
            throw new Error(`Ownership history with ID ${id} not found.`);
        }

        // Cache the result
        await redis.setEx(cacheKey, DEFAULT_EXPIRATION, JSON.stringify(response));
        return response;
    }

    async deleteOwnershipHistory(id: string): Promise<OwnershipHistory> {
        try {
            // First get the record to know which VIN to clear cache for
            const existingRecord = await prisma.ownershipHistory.findUnique({
                where: { id },
            });

            if (!existingRecord) {
                throw new Error(`Ownership history with ID ${id} not found.`);
            }

            const res = await prisma.ownershipHistory.delete({
                where: { id },
            });

            // Clear all related caches
            const cacheKey = `ownershipHistory:${id}`;
            await redis.del(cacheKey);
            await this.clearOwnershipHistoryCaches(existingRecord.vehicle_vin);

            return res;
        } catch (error) {
            const prismaError = error as { code?: string; message?: string };
            console.error("Prisma delete error:", prismaError);
            console.error("Error code:", prismaError.code);
            console.error("Error message:", prismaError.message);
            throw error;
        }
    }

    async getAllOwnershipHistories(): Promise<OwnershipHistory[]> {
        try {
            const cacheKey = 'ownershipHistories';
            const cachedHistories = await redis.get(cacheKey);
            
            if (cachedHistories) {
                console.log("Returning cached ownership histories");
                return JSON.parse(cachedHistories);
            }

            const histories = await prisma.ownershipHistory.findMany({
                include: {
                    owner: true,
                    vehicle: true,
                },
            });

            // Always cache the result (even if empty array)
            await redis.setEx(cacheKey, DEFAULT_EXPIRATION, JSON.stringify(histories));
            return histories;

        } catch (error) {
            const prismaError = error as { code?: string; message?: string };
            console.error("Prisma fetch error:", prismaError);
            console.error("Error code:", prismaError.code);
            console.error("Error message:", prismaError.message);
            throw error;
        }
    }

    async createVehicleOwner(data: Omit<VehicleOwner, 'id'>): Promise<VehicleOwner> {
        if (!data.residential_address) {
            throw new Error("Residential address is required to create a vehicle owner.");
        }
        
        try {
            const response = await prisma.vehicleOwner.create({
                data
            });

            // Cache the individual record
            await redis.setEx(`owner:${response.id}`, DEFAULT_EXPIRATION, JSON.stringify(response));
            
            // Clear aggregate cache to ensure fresh data on next fetch
            await this.clearOwnerCaches();

            return response;
        } catch (error) {
            const prismaError = error as { code?: string; message?: string };
            console.error("Prisma create error:", prismaError);
            console.error("Error code:", prismaError.code);
            console.error("Error message:", prismaError.message);
            throw error;
        }
    }

    async getVehicleOwnerById(id: string): Promise<VehicleOwner | null> {
        try {
            const cacheKey = `owner:${id}`;
            const cachedData = await redis.get(cacheKey);
            
            if (cachedData) {
                console.log("Returning cached owner data for ID:", id);
                return JSON.parse(cachedData);
            }

            console.log("No cached data found, querying database for ID:", id);
            const owner = await prisma.vehicleOwner.findUnique({
                where: { id },
            });
            
            if (!owner) {
                throw new Error(`Owner with ID ${id} not found.`);
            }

            await redis.setEx(cacheKey, DEFAULT_EXPIRATION, JSON.stringify(owner));
            return owner;
        } catch (error) {
            console.error("Error in getVehicleOwnerById:", error);
            throw new Error(`Failed to retrieve owner with ID ${id}.`);
        }
    }

    async updateVehicleOwner(id: string, data: Partial<VehicleOwner>): Promise<VehicleOwner> {
        try {
            const res = await prisma.vehicleOwner.update({
                where: { id },
                data,
            });

            // Update individual cache
            const cacheKey = `owner:${id}`;
            await redis.setEx(cacheKey, DEFAULT_EXPIRATION, JSON.stringify(res));
            
            // Clear aggregate cache to ensure consistency
            await this.clearOwnerCaches();

            return res;
        } catch (error) {
            const prismaError = error as { code?: string; message?: string };
            console.error("Prisma update error:", prismaError);
            throw error;
        }
    }

    async deleteVehicleOwner(id: string): Promise<VehicleOwner> {
        try {
            const res = await prisma.vehicleOwner.delete({
                where: { id },
            });

            // Clear individual cache
            const cacheKey = `owner:${id}`;
            await redis.del(cacheKey);
            
            // Clear aggregate cache
            await this.clearOwnerCaches();

            return res;
        } catch (error) {
            const prismaError = error as { code?: string; message?: string };
            console.error("Prisma delete error:", prismaError);
            throw error;
        }
    }

    async getAllVehicleOwners(): Promise<VehicleOwner[]> {
        const cacheKey = 'allowners';
        const cachedOwners = await redis.get(cacheKey);
        
        if (cachedOwners) {
            console.log("Returning cached vehicle owners");
            return JSON.parse(cachedOwners);
        }
        
        const response = await prisma.vehicleOwner.findMany();
        
        // Always cache the result
        await redis.setEx(cacheKey, DEFAULT_EXPIRATION, JSON.stringify(response));
        return response;
    }

    async getOwnershipHistoryByVin(vin: string): Promise<OwnershipHistory[]> {
        try {
            const cacheKey = `ownershipHistory:${vin}`;
            const cachedData = await redis.get(cacheKey);
            
            if (cachedData) {
                console.log("Returning cached ownership history for VIN:", vin);
                return JSON.parse(cachedData);
            }
            
            console.log("No cached data found, querying database for VIN:", vin);
            const history = await prisma.ownershipHistory.findMany({
                where: { vehicle_vin: vin },
                include: {
                    owner: true,
                    vehicle: true,
                },
            });
            
            // Always cache the result
            await redis.setEx(cacheKey, DEFAULT_EXPIRATION, JSON.stringify(history));
            return history;
        } catch (error) {
            console.error("Error in getOwnershipHistoryByVin:", error);
            throw new Error(`Failed to retrieve ownership history for VIN ${vin}.`);
        }
    }

    async updateOwnershipHistory(id: string, data: Partial<OwnershipHistory>): Promise<OwnershipHistory> {
        try {
            // First get the current record to know which caches to clear
            const currentRecord = await prisma.ownershipHistory.findUnique({
                where: { id },
            });

            if (!currentRecord) {
                throw new Error(`Ownership history with ID ${id} not found.`);
            }

            const updatedHistory = await prisma.ownershipHistory.update({
                where: { id },
                data,
                include: {
                    owner: true,
                    vehicle: true,
                },
            });

            // Update individual cache
            const cacheKey = `ownershipHistory:${id}`;
            await redis.setEx(cacheKey, DEFAULT_EXPIRATION, JSON.stringify(updatedHistory));

            // Clear aggregate caches for both old and new VIN (if VIN changed)
            await this.clearOwnershipHistoryCaches(currentRecord.vehicle_vin);
            if (data.vehicle_vin && data.vehicle_vin !== currentRecord.vehicle_vin) {
                await this.clearOwnershipHistoryCaches(data.vehicle_vin);
            }

            return updatedHistory;
        } catch (error) {
            const prismaError = error as { code?: string; message?: string };
            console.error("Prisma update error:", prismaError);
            console.error("Error code:", prismaError.code);
            console.error("Error message:", prismaError.message);
            throw error;
        }
    }
}