import { PrismaClient } from "../generated/prisma";
import { createClient } from "redis";

const prisma = new PrismaClient();

const redis = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6381'
});

redis.connect().catch(err => {
    console.error("Failed to connect to Redis:", err);
});

export class DashboardService {
    async getDashboardStats() {
        const cacheKey = "dashboard:stats";
        const cachedStats = await redis.get(cacheKey);

        if (cachedStats) return JSON.parse(cachedStats);

        const [servicesToday, servicesThisMonth, totalVehicles, totalServices] = await Promise.all([
            this.getServicesCount("day"),
            this.getServicesCount("month"),
            prisma.serviceRecord.groupBy({ by: ["vin"] }).then(result => result.length),
            prisma.serviceRecord.count()
        ]);

        const stats = {
            servicesToday,
            servicesThisMonth,
            totalVehicles,
            totalServices
        };

        await redis.setEx(cacheKey, 300, JSON.stringify(stats)); // Cache for 5 mins
        return stats;
    }

    private async getServicesCount(period: "day" | "month") {
        const now = new Date();
        let startDate: Date;

        if (period === "day") {
            startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        } else {
            startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        }

        return prisma.serviceRecord.count({
            where: { dateOfService: { gte: startDate } }
        });
    }

    async getRecentServices(limit = 5) {
        const cacheKey = `dashboard:recent:${limit}`;
        const cached = await redis.get(cacheKey);

        if (cached) return JSON.parse(cached);

        const services = await prisma.serviceRecord.findMany({
            orderBy: { dateOfService: "desc" },
            take: limit,
            select: {
                id: true,
                vin: true,
                dateOfService: true,
                serviceTypes: true,
                mechanicName: true,
                odometerReading: true
            }
        });

        await redis.setEx(cacheKey, 60, JSON.stringify(services)); // Cache for 1 min
        return services;
    }

    async getServiceDistribution() {
        const cacheKey = "dashboard:distribution";
        const cached = await redis.get(cacheKey);

        if (cached) return JSON.parse(cached);

        const categories = await prisma.serviceRecord.groupBy({
            by: ["category"],
            _count: { _all: true }
        });
        const serviceTypes = await prisma.$queryRaw`
        SELECT 
            unnest("serviceTypes") as name,
            COUNT(*) as count
        FROM "ServiceRecord"
        WHERE "serviceTypes" IS NOT NULL
        GROUP BY unnest("serviceTypes")
        ORDER BY count DESC
        LIMIT 5
    ` as Array<{ name: string; count: bigint }>;

        const result = {
            categories: categories.map(c => ({
                name: c.category || "Uncategorized",
                count: c._count._all
            })),
            serviceTypes: serviceTypes.map((st: any) => ({
                name: st.name,
                count: Number(st.count)
            }))
        };

        await redis.setEx(cacheKey, 600, JSON.stringify(result)); // Cache for 10 mins
        return result;
    }
}