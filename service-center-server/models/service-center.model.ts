import { PrismaClient, ServiceCenter } from "../generated/prisma"
import { createClient } from "redis";

const redis = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6381'
});

redis.connect().catch(err => {
    console.error("Failed to connect to Redis:", err);
});
const prisma = new PrismaClient()

export class ServiceCenterModel {
    async createServiceCenter(data: ServiceCenter): Promise<ServiceCenter> {
        try {
            const serviceCenter = await prisma.serviceCenter.create({
                data: {
                    ...data,
                    status: (data.status.toUpperCase() || 'PENDING') as ServiceCenter['status'],
                }
            });
            const cachedServiceCenters = await redis.get('serviceCenters');
            if (cachedServiceCenters) {
                const serviceCenters = JSON.parse(cachedServiceCenters) as ServiceCenter[];
                serviceCenters.push(serviceCenter);
                await redis.setEx('serviceCenters', 60 * 60 * 24, JSON.stringify(serviceCenters));
            }
            await redis.setEx(`serviceCenter:${serviceCenter.id}`, 60 * 60 * 24, JSON.stringify(serviceCenter));
            return serviceCenter;
        } catch (error) {
            console.error("Error creating service center:", error);
            throw error;
        }
    }

    async getServiceCenterById(id: string): Promise<ServiceCenter | null> {
        try {
            const cachedServiceCenter = await redis.get(`serviceCenter:${id}`);
            if (cachedServiceCenter) {
                console.log("Fetched service center from Redis cache");
                return JSON.parse(cachedServiceCenter) as ServiceCenter;
            }

            const serviceCenter = await prisma.serviceCenter.findUnique({
                where: { id }
            });

            if (serviceCenter) {
                await redis.setEx(`serviceCenter:${id}`, 60 * 60 * 24, JSON.stringify(serviceCenter));
            }
            return serviceCenter;
        } catch (error) {
            console.error("Error fetching service center by ID:", error);
            throw error;
        }
    }

    async updateServiceCenter(id: string, data: Partial<ServiceCenter>): Promise<ServiceCenter | null> {
        try {
            const serviceCenter = await prisma.serviceCenter.update({
                where: { id },
                data
            })
            await redis.setEx(`serviceCenter:${id}`, 60 * 60 * 24, JSON.stringify(serviceCenter));
            return serviceCenter
        } catch (error) {
            console.error("Error updating service center:", error)
            throw error
        }
    }

    async deleteServiceCenter(id: string): Promise<ServiceCenter | null> {
        try {
            const serviceCenter = await prisma.serviceCenter.delete({
                where: { id }
            })
            await redis.del(`serviceCenter:${id}`);
            return serviceCenter
        } catch (error) {
            console.error("Error deleting service center:", error)
            throw error
        }
    }

    async getAllServiceCenters(): Promise<ServiceCenter[]> {
        try {
            const cachedServiceCenters = await redis.get('serviceCenters');
            if (cachedServiceCenters) {
                console.log("Fetched service centers from Redis cache");
                return JSON.parse(cachedServiceCenters) as ServiceCenter[];
            }

            const serviceCenters = await prisma.serviceCenter.findMany();
            await redis.setEx('serviceCenters', 60 * 60 * 24, JSON.stringify(serviceCenters));
            return serviceCenters;
        } catch (error) {
            console.error("Error fetching all service centers:", error);
            throw error;
        }
    }

    async getServiceCenterByEmailAndUserName(email: string, userName: string): Promise<ServiceCenter | null> {
        try {
            const cachedServiceCenter = await redis.get(`serviceCenter:${email}:${userName}`);
            if (cachedServiceCenter) {
                console.log("Fetched service center from Redis cache by email and username");
                return JSON.parse(cachedServiceCenter) as ServiceCenter;
            }

            console.log("cachedServiceCenter: ", cachedServiceCenter, "email:", email, "user: ", userName);

            const serviceCenter = await prisma.serviceCenter.findFirst({
                where: {
                    portalEmail: email,
                    preferredUsername: userName
                }
            });

            console.log("serviceCenter:", serviceCenter);

            if (serviceCenter) {
                await redis.setEx(`serviceCenter:${serviceCenter.id}`, 60 * 60 * 24, JSON.stringify(serviceCenter));
            }
            return serviceCenter;
        } catch (error) {
            console.error("Error fetching service center by email and username:", error);
            throw error;
        }
    }
}