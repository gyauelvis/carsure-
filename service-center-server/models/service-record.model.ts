import { PrismaClient, ServiceRecord } from "../generated/prisma"
import { createClient } from "redis";

const prisma = new PrismaClient();

const redis = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6381'
});

redis.connect().catch(err => {
    console.error("Failed to connect to Redis:", err);
});

export class ServiceRecordModel {
    async createServiceRecord(data: Omit<ServiceRecord, 'id'>): Promise<ServiceRecord> {
        try {
            const res = await prisma.serviceRecord.create({
                data,
            });
            console.log("Service record created successfully:", res);
            return res;
        } catch (error) {
            const prismaError = error as { code?: string; message?: string };
            console.error("Prisma create error:", prismaError);
            console.error("Error code:", prismaError.code);
            console.error("Error message:", prismaError.message);
            throw error;
        }
    }

    async getAllServicesRecordedByVin(vin: string): Promise<ServiceRecord[]> {
        try {
            const cachedServices = await redis.get(`services:${vin}`);
            if (cachedServices) {
                console.log("Fetched service records from Redis cache");
                return JSON.parse(cachedServices) as ServiceRecord[];
            }

            console.log("miss:", vin);
            const services = await prisma.serviceRecord.findMany({
                where: { vin },
                orderBy: { createdAt: 'desc' },
                include: {
                    serviceCenter: {
                        select: {
                            businessName: true,
                            address: true,
                        }
                    },
                }
            });

            if (services.length != 0) {
                await redis.setEx(`services:${vin}`, 60 * 2, JSON.stringify(services));
            }
            return services;

        } catch (error) {
            console.error("Error fetching service records from Redis:", error);
            throw new Error("Failed to fetch service records by VIN");
        }

    }

    async getServiceRecordById(id: string): Promise<ServiceRecord | null> {
        try {
            const cachedService = await redis.get(`service:${id}`);
            if (cachedService) {
                console.log("Fetched service record from Redis cache");
                console.log("hit:", id);
                console.log("cachedService:", cachedService);
                return JSON.parse(cachedService) as ServiceRecord;
            }
            console.log("miss:");

            const data = await prisma.serviceRecord.findUnique({
                where: { id },
            });

            if (data) {
                console.log("Setting service record in Redis cache", data);
                await redis.setEx(`service:${id}`, 60 * 60 * 24, JSON.stringify(data));
            }

            return data;
        } catch (error) {
            console.error("Error fetching service record by ID:", error);
            throw new Error("Failed to fetch service record by ID");
        }

    }

    async updateServiceRecord(id: string, data: Partial<ServiceRecord>): Promise<ServiceRecord> {
        return prisma.serviceRecord.update({
            where: { id },
            data,
        });
    }
    async deleteServiceRecord(id: string): Promise<ServiceRecord> {
        return prisma.serviceRecord.delete({
            where: { id },
        });
    }

    async getAllServiceRecords(): Promise<ServiceRecord[]> {
        const services = await prisma.serviceRecord.findMany();
        return services;
    }

    async getAllVINRelatedImages(vin: string): Promise<string[]> {
        const response = await prisma.serviceRecord.findMany({
            where: {
                vin
            },
            select: {
                imageURL: true
            }
        })
        const data = response.flatMap(images => images.imageURL);
        return data;
    }
}