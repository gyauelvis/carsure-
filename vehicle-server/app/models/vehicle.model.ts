import { DVLAInspection, PrismaClient, Vehicle } from "../../generated/prisma";
import { createClient } from "redis";
import { sendLicensePlateAssignmentEmail } from "../services/mail.service";
import { OwnerModel } from "./owner.model";

const DEFAULT_EXPIRATION = 60;
const prisma = new PrismaClient();
const ownerModel = new OwnerModel();

const redis = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6381'
});
redis.connect().catch(err => {
    console.error("Failed to connect to Redis:", err);
});

export class VehicleModel {
    // Helper method to clear all vehicle-related caches for a specific vehicle
    private async clearVehicleCaches(vin: string, licensePlate?: string, ccvrId?: string): Promise<void> {
        const keysToDelete = [
            `vehicle:${vin.toUpperCase()}`,
        ];

        if (licensePlate) {
            keysToDelete.push(`vehicle:licensePlate:${licensePlate.toUpperCase()}`);
        }

        if (ccvrId) {
            keysToDelete.push(`vehicle:ccvr:${ccvrId}`);
        }

        await Promise.all(keysToDelete.map(key => redis.del(key)));
    }

    // Helper method to clear search caches
    private async clearSearchCaches(): Promise<void> {
        try {
            const searchKeys: string[] = [];
            let cursor = '0';
            do {
                const result = await redis.scan(cursor, {
                    MATCH: 'vehicle-search:*',
                    COUNT: 100
                });
                cursor = result.cursor.toString();
                searchKeys.push(...result.keys);
            } while (cursor !== '0');

            if (searchKeys.length > 0) {
                await Promise.all(searchKeys.map(key => redis.del(key)));
            }
        } catch (error) {
            console.error("Error clearing search caches:", error);
        }
    }

    // Helper method to clear inspection caches
    private async clearInspectionCaches(): Promise<void> {
        await redis.del('all-booked-inspections');
    }

    async createVehicle(data: Omit<Vehicle, 'id' | 'ccvr_id'>): Promise<Vehicle> {
        if (!data.vin || !data.make || !data.model || !data.year)
            throw new Error("VIN, make, model, and year are required to create a vehicle.");

        const existingVehicle = await prisma.vehicle.findUnique({
            where: { vin: data.vin.toUpperCase() },
        });

        if (existingVehicle)
            throw new Error(`Vehicle with VIN ${data.vin} already exists.`);

        const ccvrID = `GHA-${Date.now()}-${Math.floor(Math.random() * 1000)}-${data.vin.slice(0, 3).toUpperCase()}`;

        try {
            const vehicle = await prisma.vehicle.create({
                data: {
                    ...data,
                    vin: data.vin.toUpperCase(),
                    owner_id: data.owner_id === "" ? null : data.owner_id,
                    ccvr_id: ccvrID,
                },
                include: {
                    ownership_history: {
                        include: {
                            owner: true,
                        },
                    },
                }
            });

            // Cache the new vehicle with all its possible cache keys
            const vinCacheKey = `vehicle:${vehicle.vin}`;
            const ccvrCacheKey = `vehicle:ccvr:${vehicle.ccvr_id}`;

            await redis.setEx(vinCacheKey, DEFAULT_EXPIRATION, JSON.stringify(vehicle));
            await redis.setEx(ccvrCacheKey, DEFAULT_EXPIRATION, JSON.stringify(vehicle));

            if (vehicle.license_plate) {
                const licensePlateCacheKey = `vehicle:licensePlate:${vehicle.license_plate}`;
                await redis.setEx(licensePlateCacheKey, DEFAULT_EXPIRATION, JSON.stringify(vehicle));
            }

            // Clear search caches since a new vehicle is available for search
            await this.clearSearchCaches();

            return vehicle;

        } catch (error: unknown) {
            const prismaError = error as { code?: string; message?: string };
            console.error("Prisma create error:", prismaError);
            console.error("Error code:", prismaError.code);
            console.error("Error message:", prismaError.message);
            throw error;
        }
    }

    async getVehicleByVin(vin: string): Promise<Vehicle> {
        try {
            const cacheKey = `vehicle:${vin.toUpperCase()}`;
            const cachedData = await redis.get(cacheKey);
            if (cachedData) {
                console.log("Returning cached vehicle data for VIN:", vin);
                return JSON.parse(cachedData);
            }

            console.log("No cached data found, querying database for VIN:", vin);
            const vehicle = await prisma.vehicle.findUnique({
                where: { vin: vin.toUpperCase() },
                include: {
                    ownership_history: {
                        include: {
                            owner: true,
                        },
                    },
                },
            });

            if (!vehicle) {
                throw new Error(`Vehicle with VIN ${vin} not found.`);
            }

            // Cache the result
            await redis.setEx(cacheKey, DEFAULT_EXPIRATION, JSON.stringify(vehicle));
            return vehicle;

        } catch (err) {
            console.error("Error in getVehicleByVin:", err);
            throw new Error(`Failed to retrieve vehicle with VIN ${vin}.`);
        }
    }

    async updateVehicle(vin: string, data: Partial<Vehicle>): Promise<Vehicle> {
        try {
            // First get the current vehicle to know what caches to clear
            const currentVehicle = await prisma.vehicle.findUnique({
                where: { vin: vin.toUpperCase() },
            });

            if (!currentVehicle) {
                throw new Error(`Vehicle with VIN ${vin} not found.`);
            }

            const isUpdatingLicensePlate = data.license_plate && data.license_plate !== "";

            const updateData: any = {};
            if (data.owner_id) {
                updateData.current_owner_id = {
                    connect: { id: data.owner_id }
                };
                const { owner_id, ...restData } = data;
                Object.assign(updateData, restData);
            } else {
                Object.assign(updateData, data);
            }

            const response = await prisma.vehicle.update({
                where: { vin: vin.toUpperCase() },
                data: updateData,
                include: {
                    current_owner_id: true,
                    ownership_history: {
                        include: {
                            owner: true,
                        },
                    },
                }
            });

            // Clear all related caches for the old data
            await this.clearVehicleCaches(
                currentVehicle.vin,
                currentVehicle.license_plate || undefined,
                currentVehicle.ccvr_id
            );

            // If license plate changed, also clear the old license plate cache
            if (data.license_plate && currentVehicle.license_plate &&
                data.license_plate.toUpperCase() !== currentVehicle.license_plate.toUpperCase()) {
                await redis.del(`vehicle:licensePlate:${currentVehicle.license_plate.toUpperCase()}`);
            }

            // Cache the updated vehicle with all its cache keys
            const vinCacheKey = `vehicle:${response.vin}`;
            const ccvrCacheKey = `vehicle:ccvr:${response.ccvr_id}`;

            await redis.setEx(vinCacheKey, DEFAULT_EXPIRATION, JSON.stringify(response));
            await redis.setEx(ccvrCacheKey, DEFAULT_EXPIRATION, JSON.stringify(response));

            if (response.license_plate) {
                const licensePlateCacheKey = `vehicle:licensePlate:${response.license_plate}`;
                await redis.setEx(licensePlateCacheKey, DEFAULT_EXPIRATION, JSON.stringify(response));
            }

            // Clear search caches since vehicle data changed
            await this.clearSearchCaches();

            // Handle license plate email notification
            if (isUpdatingLicensePlate && response.license_plate) {
                let ownerDetails = response.current_owner_id;

                if (!ownerDetails && response.owner_id) {
                    ownerDetails = await ownerModel.getVehicleOwnerById(response.owner_id);
                }

                if (ownerDetails && ownerDetails.email) {
                    const vehicleDetails = {
                        make: response.make,
                        model: response.model,
                        year: response.year,
                        vin: response.vin,
                    };

                    try {
                        await sendLicensePlateAssignmentEmail(
                            ownerDetails.email,
                            ownerDetails.name,
                            response.license_plate,
                            vehicleDetails
                        );
                    } catch (emailError) {
                        console.error('Failed to send license plate email:', emailError);
                    }
                }
            }

            return response;
        } catch (error) {
            console.error("Error in updateVehicle:", error);
            throw error;
        }
    }

    async deleteVehicle(vin: string): Promise<Vehicle> {
        try {
            // First get the vehicle to know what caches to clear
            const vehicleToDelete = await prisma.vehicle.findUnique({
                where: { vin: vin.toUpperCase() },
            });

            if (!vehicleToDelete) {
                throw new Error(`Vehicle with VIN ${vin} not found.`);
            }

            const deletedVehicle = await prisma.vehicle.delete({
                where: { vin: vin.toUpperCase() },
            });

            // Clear all related caches
            await this.clearVehicleCaches(
                vehicleToDelete.vin,
                vehicleToDelete.license_plate || undefined,
                vehicleToDelete.ccvr_id
            );

            // Clear search caches since vehicle is no longer available
            await this.clearSearchCaches();

            return deletedVehicle;
        } catch (error) {
            console.error("Error in deleteVehicle:", error);
            throw error;
        }
    }

    async getAllVehicles(): Promise<Vehicle[]> {
        try {
            const cacheKey = 'all-vehicles';
            const cachedData = await redis.get(cacheKey);
            if (cachedData) {
                console.log("Returning cached vehicles data");
                return JSON.parse(cachedData);
            }

            console.log("No cached data found, querying database for all vehicles");
            const vehicles = await prisma.vehicle.findMany({
                include: {
                    ownership_history: true,
                },
            });

            console.log("Retrieved vehicles:", vehicles);

            // Cache the result
            await redis.setEx(cacheKey, DEFAULT_EXPIRATION, JSON.stringify(vehicles));
            return vehicles;
        } catch (error) {
            console.error("Error in getAllVehicles:", error);
            throw error;
        }
    }

    async searchVehicles(searchTerm: string): Promise<Vehicle[]> {
        try {
            const cacheKey = `vehicle-search:${searchTerm.toLowerCase()}`;
            const cachedData = await redis.get(cacheKey);
            if (cachedData) {
                console.log("Returning cached data for search term:", searchTerm);
                return JSON.parse(cachedData);
            }

            console.log("No cached data found, querying database for search term:", searchTerm);
            const data = await prisma.vehicle.findMany({
                where: {
                    OR: [
                        { vin: { contains: searchTerm, mode: 'insensitive' } },
                        { license_plate: { contains: searchTerm, mode: 'insensitive' } }
                    ]
                },
                take: 3,
            });

            // Always cache the result (even empty arrays)
            await redis.setEx(cacheKey, DEFAULT_EXPIRATION, JSON.stringify(data));
            return data;

        } catch (err) {
            console.error("Error in searchVehicles:", err);
            // Fallback to direct database query
            return await prisma.vehicle.findMany({
                where: {
                    OR: [
                        { vin: { contains: searchTerm, mode: 'insensitive' } },
                        { license_plate: { contains: searchTerm, mode: 'insensitive' } }
                    ]
                },
                take: 3,
            });
        }
    }

    async getRecentlySearchedVinData(): Promise<Vehicle[]> {
        try {
            const searchKeys: string[] = [];
            let cursor = '0';
            do {
                const result = await redis.scan(cursor, {
                    MATCH: 'vehicle-search:*',
                    COUNT: 100
                });
                cursor = result.cursor.toString();
                searchKeys.push(...result.keys);
            } while (cursor !== '0');

            if (searchKeys.length === 0) {
                console.log("No cached search data found");
                return [];
            }

            const cachedResults = await redis.mGet(searchKeys);
            const allVehicles: Vehicle[] = [];

            for (const result of cachedResults) {
                if (result) {
                    const vehicles: Vehicle[] = JSON.parse(result);
                    allVehicles.push(...vehicles);
                }
            }

            const uniqueVehicles = allVehicles.filter((vehicle, index, self) =>
                index === self.findIndex(v => v.vin === vehicle.vin)
            );

            return uniqueVehicles;
        } catch (err) {
            console.error("Error in getRecentlySearchedVinData:", err);
            return [];
        }
    }

    async getVehicleByCCVR(ccvr: string): Promise<Vehicle | null> {
        try {
            const cacheKey = `vehicle:ccvr:${ccvr}`;
            const cachedData = await redis.get(cacheKey);
            if (cachedData) {
                console.log("Returning cached vehicle data for CCVR:", ccvr);
                return JSON.parse(cachedData);
            }

            console.log("No cached data found, querying database for CCVR:", ccvr);
            const vehicle = await prisma.vehicle.findUnique({
                where: { ccvr_id: ccvr },
                include: {
                    ownership_history: {
                        include: {
                            owner: true,
                        },
                    },
                },
            });

            if (vehicle) {
                await redis.setEx(cacheKey, DEFAULT_EXPIRATION, JSON.stringify(vehicle));
            }

            return vehicle;

        } catch (err) {
            console.error("Error in getVehicleByCCVR:", err);
            throw new Error(`Failed to retrieve vehicle with CCVR ${ccvr}.`);
        }
    }

    async getVehicleByLicensePlate(licensePlate: string): Promise<Vehicle | null> {
        try {
            const cacheKey = `vehicle:licensePlate:${licensePlate.toUpperCase()}`;
            const cachedData = await redis.get(cacheKey);
            if (cachedData) {
                console.log("Returning cached vehicle data for license plate:", licensePlate);
                return JSON.parse(cachedData);
            }

            console.log("No cached data found, querying database for license plate:", licensePlate);
            const vehicle = await prisma.vehicle.findUnique({
                where: { license_plate: licensePlate.toUpperCase() },
                include: {
                    ownership_history: {
                        include: {
                            owner: true,
                        },
                    },
                },
            });

            if (vehicle) {
                await redis.setEx(cacheKey, DEFAULT_EXPIRATION, JSON.stringify(vehicle));
            }

            return vehicle;

        } catch (err) {
            console.error("Error in getVehicleByLicensePlate:", err);
            throw new Error(`Failed to retrieve vehicle with license plate ${licensePlate}.`);
        }
    }

    async createVehicleInspection(data: Omit<DVLAInspection, 'id' | 'ccvr_id'>): Promise<DVLAInspection> {
        if (!data.vin || !data.inspection_date || !data.inspection_location) {
            throw new Error("VIN, inspection date, and location are required to create an inspection record.");
        }

        try {
            const inspection = await prisma.dVLAInspection.create({
                data: {
                    ...data,
                    vin: data.vin.toUpperCase(),
                }
            });

            console.log("DVLA Inspection created successfully:", inspection);

            // Clear the booked inspections cache since a new inspection was added
            await this.clearInspectionCaches();

            return inspection;
        } catch (error: unknown) {
            const prismaError = error as { code?: string; message?: string };
            console.error("Prisma create error:", prismaError);
            console.error("Error code:", prismaError.code);
            console.error("Error message:", prismaError.message);
            throw error;
        }
    }

    async getVehicleInspectionsByVIN(vin: string): Promise<DVLAInspection[]> {
        try {
            const cacheKey = `inspections:${vin.toUpperCase()}`;
            const cachedData = await redis.get(cacheKey);
            if (cachedData) {
                console.log("Returning cached inspection data for VIN:", vin);
                return JSON.parse(cachedData);
            }

            console.log("No cached data found, querying database for inspections for VIN:", vin);
            const inspections = await prisma.dVLAInspection.findMany({
                where: { vin: vin.toUpperCase() },
            });

            if (inspections.length === 0) {
                throw new Error(`No inspections found for vehicle with VIN ${vin}.`);
            }

            // Cache the result
            await redis.setEx(cacheKey, DEFAULT_EXPIRATION, JSON.stringify(inspections));
            return inspections;
        } catch (error) {
            console.error("Error retrieving vehicle inspections:", error);
            throw new Error(`Failed to retrieve inspections for vehicle with VIN ${vin}.`);
        }
    }

    async getAllBookedInspections(): Promise<DVLAInspection[]> {
        try {
            const cacheKey = 'all-booked-inspections';
            const cachedData = await redis.get(cacheKey);
            if (cachedData) {
                console.log("Returning cached booked inspections data");
                return JSON.parse(cachedData);
            }

            console.log("No cached data found, querying database for all booked inspections");
            const inspections = await prisma.dVLAInspection.findMany({
                where: {
                    inspection_status: null,
                },
                include: {
                    vehicle: true,
                    owner: true,
                },
                orderBy: {
                    inspection_date: 'asc',
                },
            });

            console.log("Retrieved booked inspections:", inspections.length);

            // Always cache the result
            await redis.setEx(cacheKey, 60, JSON.stringify(inspections));
            return inspections;
        } catch (error) {
            console.error("Error retrieving all booked inspections:", error);
            throw new Error("Failed to retrieve all booked inspections.");
        }
    }

    async updateInspection(id: string, data: Partial<DVLAInspection>): Promise<DVLAInspection> {
        try {
            // Get the current inspection to know which VIN cache to clear
            const currentInspection = await prisma.dVLAInspection.findUnique({
                where: { id },
            });

            if (!currentInspection) {
                throw new Error(`Inspection with ID ${id} not found.`);
            }

            const updatedInspection = await prisma.dVLAInspection.update({
                where: { id },
                data: {
                    inspection_status: data.inspection_status,
                    inspection_notes: data.inspection_notes,
                    emission_result: data.emission_result,
                    body_condition: data.body_condition,
                    tyres_condition: data.tyres_condition,
                    lights_functioning: data.lights_functioning,
                    horn_working: data.horn_working,
                    brakes_check: data.brakes_check,
                    modifications: data.modifications,
                    odometer_reading_km: data.odometer_reading_km,
                }
            });

            console.log("Inspection status updated successfully:", updatedInspection);

            // Clear related caches
            await this.clearInspectionCaches();
            await redis.del(`inspections:${currentInspection.vin}`);

            return updatedInspection;
        } catch (error) {
            console.error("Error updating inspection status:", error);
            throw new Error(`Failed to update inspection status for ID ${id}.`);
        }
    }
}