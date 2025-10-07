import { PrismaClient, ImportRecord } from "../../generated/prisma";
import { createCustomsOfficerUser, updateCustomsOfficerUser, getCustomsOfficerUserById } from "../services/admin.service";
import { signInUser } from "../services/auth.service";
import { sendWelcomeEmail, sendInstructionsToImporterEmail } from "../services/mail.service";
import { createClient } from "redis";

const DEFAULT_EXPIRATION = 60 * 60 * 24;

const redis = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6381'
});
redis.connect().catch(err => {
    console.error("Failed to connect to Redis:", err);
});


type userMetaDataType = {
    name: string,
    role: string,
    profileImageUrl?: string,
    user_name: string,
    phone: string,
    email: string,
    stakeholder?: string,
    badge_number?: string,
    isActive: string
}

const prisma = new PrismaClient();

export class ImportationModel {

    private async getVehicleCCVRID(vin: string): Promise<string> {
        try {
            const cacheKey = `vehicleCCVRID:${vin.toUpperCase()}`;
            // const cachedCCVRID = await redis.get(cacheKey);
            // if (cachedCCVRID) {
            //     return cachedCCVRID;
            // }
            const vehicle = await prisma.vehicle.findUnique({
                where: { vin: vin.toUpperCase() },
                select: { ccvr_id: true },
            });
            if (!vehicle) {
                throw new Error(`Vehicle with VIN ${vin} not found.`);
            }

            // Fixed: Use setEx instead of setex
            await redis.setEx(cacheKey, DEFAULT_EXPIRATION, vehicle.ccvr_id);

            return vehicle.ccvr_id;
        } catch (error) {
            console.error("Error retrieving vehicle CCVR ID:", error);
            throw new Error(`Failed to retrieve CCVR ID for vehicle with VIN ${vin}.`);
        }
    }

    async createImportRecord(data: Omit<ImportRecord, 'id'>): Promise<ImportRecord> {
        try {
            const res = await prisma.importRecord.create({
                data,
            });
            const vehicleCCVRID = await this.getVehicleCCVRID(data.vehicle_vin);
            await sendInstructionsToImporterEmail(
                data.importer_email,
                data.importer_name,
                vehicleCCVRID
            );

            const cachedImports = await redis.get('importRecords');
            if (cachedImports) {
                const data: ImportRecord[] = JSON.parse(cachedImports);
                data.push(res);
                // Fixed: Use setEx instead of setex
                await redis.setEx('importRecords', DEFAULT_EXPIRATION, JSON.stringify(data));
            }

            return res;
        } catch (error) {
            const prismaError = error as { code?: string; message?: string };
            console.error("Prisma create error:", prismaError);
            console.error("Error code:", prismaError.code);
            console.error("Error message:", prismaError.message);
            throw error;
        }
    }

    async getImportRecordById(id: string): Promise<ImportRecord | null> {
        const cacheKey = `importRecord:${id}`;
        const cachedRecord = await redis.get(cacheKey);
        if (cachedRecord) {
            return JSON.parse(cachedRecord);
        }

        const record = await prisma.importRecord.findUnique({
            where: { id },
        });

        if (record) {
            await redis.set(cacheKey, JSON.stringify(record), {
                EX: DEFAULT_EXPIRATION
            });
        }

        return record;
    }

    async updateImportRecord(id: string, data: Partial<ImportRecord>): Promise<ImportRecord> {
        return prisma.importRecord.update({
            where: { id },
            data,
        });
    }

    async deleteImportRecord(id: string): Promise<ImportRecord> {
        return prisma.importRecord.delete({
            where: { id },
        });
    }

    async getAllImportRecords(): Promise<ImportRecord[]> {
        const cachedImports = await redis.get('importRecords');
        // if (cachedImports) {
        //     return JSON.parse(cachedImports);
        // }
        const imports = await prisma.importRecord.findMany(
            {
                include: {
                    vehicle: true,
                }
            }
        );

        if (imports.length > 0) {
            await redis.setEx('importRecords', DEFAULT_EXPIRATION, JSON.stringify(imports));
        }

        console.log("Fetched import records from database:", imports.length);
        console.log("Import records:", imports);
        return imports;
    }

    async getImportRecordByVIN(vin: string): Promise<ImportRecord[]> {
        try {
            const cacheKey = `importRecordsByVIN:${vin.toUpperCase()}`;
            const cachedRecords = await redis.get(cacheKey);
            if (cachedRecords) {
                return JSON.parse(cachedRecords);
            }

            const records = await prisma.importRecord.findMany({
                where: { vehicle_vin: vin.toUpperCase() },
                include: {
                    vehicle: false,
                }
            });

            if (records.length > 0) {
                await redis.set(cacheKey, JSON.stringify(records), {
                    EX: DEFAULT_EXPIRATION
                });
            }

            return records;
        } catch (error) {
            console.error("Error retrieving import records by VIN:", error);
            throw error;
        }
    }
}


export class CustomsOfficerModel {
    async createCustomsOfficer(data: userMetaDataType): Promise<any> {
        const password: string = Math.random().toString(36).slice(-8);
        console.log('Generated password for customs officer:', password);
        try {

            const user = await createCustomsOfficerUser(data.email, password, {
                name: data.name,
                role: data.role,
                profilePicture: data.profileImageUrl,
                userName: data.user_name,
                badgeNumber: data.badge_number,
                phoneNumber: data.phone,
                email: data.email,
                stakeholder: data.stakeholder,
                isActive: data.isActive
            });

            await sendWelcomeEmail(data.email, data.name, password);

            return user;
        } catch (error) {
            console.error("Error creating customs officer user:", error);
            throw error;
        }
    }

    async signInCustomsOfficer(email: string, password: string): Promise<any> {
        try {
            console.log("Signing in customs officer with email:", email, "and password:", password);
            const user = await signInUser(email, password);
            console.log("Customs officer signed in successfully:", user);
            return user;
        } catch (error) {
            console.error("Error signing in customs officer:", error);
            throw error;
        }
    }

    async getCustomsOfficerById(id: string): Promise<any> {
        return getCustomsOfficerUserById(id);
    }

    // async updateCustomsOfficer(id: string, data: Partial<CustomsOfficer>): Promise<CustomsOfficer> {
    //     return prisma.customsOfficer.update({
    //         where: { id },
    //         data,
    //     });
    // }

    // async deleteCustomsOfficer(id: string): Promise<CustomsOfficer> {
    //     return prisma.customsOfficer.delete({
    //         where: { id },
    //     });
    // }

    // async getAllCustomsOfficers(): Promise<CustomsOfficer[]> {
    //     return prisma.customsOfficer.findMany();
    // }
}