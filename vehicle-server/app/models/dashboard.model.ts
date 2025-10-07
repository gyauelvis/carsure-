import { PrismaClient } from "../../generated/prisma";
import { createClient } from "redis";

const DEFAULT_EXPIRATION = 60 * 60 * 1; // 1 hour
const DASHBOARD_CACHE_EXPIRATION = 60 * 15; // 15 minutes for dashboard data
const COUNT_CACHE_EXPIRATION = 60 * 5; // 5 minutes for simple counts
const CHART_CACHE_EXPIRATION = 60 * 30; // 30 minutes for chart data

const prisma = new PrismaClient();

const redis = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6381'
});
redis.connect().catch(err => {
    console.error("Failed to connect to Redis:", err);
});

export const dashboardModel = {
    // Helper method to clear all dashboard-related caches
    async clearDashboardCaches(): Promise<void> {
        const cachesToClear = [
            'dashboard:main',
            'dashboard:dvla',
            'dashboard:total-vehicles',
            'dashboard:total-flagged',
            'dashboard:cleared-vehicles',
            'dashboard:daily-registrations',
            'dashboard:flagged-30days',
            'dashboard:total-inspections',
            'dashboard:total-theft-reports',
            'dashboard:6month-inspections',
            'dashboard:6month-registrations'
        ];

        await Promise.all(cachesToClear.map(key => redis.del(key)));
        console.log('Dashboard caches cleared');
    },

    async getDashboardData() {
        try {
            const cacheKey = 'dashboard:main';
            const cachedData = await redis.get(cacheKey);

            if (cachedData) {
                console.log('Returning cached main dashboard data');
                return JSON.parse(cachedData);
            }

            console.log('No cached dashboard data found, fetching from database');
            const data = {
                totalVehicles: await this.getTotalVehicles(),
                totalFlaggedVehicles: await this.getTotalFlaggedVehicles(),
                clearedVehicles: await this.getClearedVehicles(),
                chartData: await this.getDailyRegistrationsLast30Days(),
            };

            // Cache the complete dashboard data
            await redis.setEx(cacheKey, DASHBOARD_CACHE_EXPIRATION, JSON.stringify(data));
            return data;
        } catch (error) {
            console.error("Error fetching dashboard data:", error);
            throw new Error("Failed to fetch dashboard data");
        }
    },

    async getTotalVehicles() {
        try {
            const cacheKey = 'dashboard:total-vehicles';
            const cachedData = await redis.get(cacheKey);

            if (cachedData) {
                console.log('Returning cached total vehicles count');
                return parseInt(cachedData);
            }

            console.log('No cached total vehicles data found, querying database');
            const totalVehicles = await prisma.vehicle.count();

            // Cache the count
            await redis.setEx(cacheKey, COUNT_CACHE_EXPIRATION, totalVehicles.toString());
            return totalVehicles;
        } catch (error) {
            console.error("Error fetching total vehicles:", error);
            throw new Error("Failed to fetch total vehicles");
        }
    },

    async getTotalFlaggedVehicles() {
        try {
            const cacheKey = 'dashboard:total-flagged';
            const cachedData = await redis.get(cacheKey);

            if (cachedData) {
                console.log('Returning cached total flagged vehicles count');
                return parseInt(cachedData);
            }

            console.log('No cached flagged vehicles data found, querying database');
            const totalFlaggedVehicles = await prisma.importRecord.count({
                where: {
                    clearance_status: "Flagged"
                }
            });

            // Cache the count
            await redis.setEx(cacheKey, COUNT_CACHE_EXPIRATION, totalFlaggedVehicles.toString());
            return totalFlaggedVehicles;
        } catch (error) {
            console.error("Error fetching total flagged vehicles:", error);
            throw new Error("Failed to fetch total flagged vehicles");
        }
    },

    async getClearedVehicles() {
        try {
            const cacheKey = 'dashboard:cleared-vehicles';
            const cachedData = await redis.get(cacheKey);

            if (cachedData) {
                console.log('Returning cached cleared vehicles count');
                return parseInt(cachedData);
            }

            console.log('No cached cleared vehicles data found, querying database');
            const clearedVehicles = await prisma.importRecord.count({
                where: {
                    clearance_status: "Cleared"
                }
            });

            // Cache the count
            await redis.setEx(cacheKey, COUNT_CACHE_EXPIRATION, clearedVehicles.toString());
            return clearedVehicles;
        } catch (error) {
            console.error("Error fetching cleared vehicles:", error);
            throw new Error("Failed to fetch cleared vehicles");
        }
    },

    async getDailyRegistrationsLast30Days() {
        try {
            const cacheKey = 'dashboard:daily-registrations';
            const cachedData = await redis.get(cacheKey);

            if (cachedData) {
                console.log('Returning cached daily registrations data');
                return JSON.parse(cachedData);
            }

            console.log('No cached daily registrations data found, querying database');
            const last30Days = new Date();
            last30Days.setDate(last30Days.getDate() - 30);

            const registrations = await prisma.vehicle.groupBy({
                by: ['created_at'],
                _count: {
                    vin: true
                },
                where: {
                    created_at: {
                        gte: last30Days
                    }
                },
                orderBy: {
                    created_at: 'asc'
                }
            });

            const flaggedVehicles = await this.getFlaggedVehiclesLast30Days();

            const groupedRegistrationData = registrations.map(registration => ({
                date: registration.created_at.toISOString().split('T')[0],
                vehicleCount: registration._count.vin,
                flaggedVehicles: 0
            }));

            const dailyRegistrations = Array.from({ length: 30 }, (_, i) => {
                const date = new Date();
                date.setDate(date.getDate() - i);
                const dateString = date.toISOString().split('T')[0];
                const registrationData = groupedRegistrationData.find(r => r.date === dateString);
                const totalCountOnDate = groupedRegistrationData.reduce((acc, curr) => {
                    if (curr.date === dateString) {
                        return acc + curr.vehicleCount;
                    }
                    return acc;
                }, 0);

                const flaggedCountOnDate = flaggedVehicles.reduce((acc: number, curr: { date: string; count: number }) => {
                    if (curr.date === dateString) {
                        return acc + curr.count;
                    }
                    return acc;
                }, 0);

                return {
                    date: dateString,
                    vehicleCount: registrationData ? totalCountOnDate : 0,
                    flaggedVehicles: flaggedVehicles ? flaggedCountOnDate : 0
                };
            }).reverse();

            // Cache the chart data
            await redis.setEx(cacheKey, CHART_CACHE_EXPIRATION, JSON.stringify(dailyRegistrations));
            return dailyRegistrations;

        } catch (error) {
            console.error("Error fetching daily registrations for the last 30 days:", error);
            throw new Error("Failed to fetch daily registrations for the last 30 days");
        }
    },

    async getFlaggedVehiclesLast30Days() {
        try {
            const cacheKey = 'dashboard:flagged-30days';
            const cachedData = await redis.get(cacheKey);

            if (cachedData) {
                console.log('Returning cached flagged vehicles 30 days data');
                return JSON.parse(cachedData);
            }

            console.log('No cached flagged vehicles 30 days data found, querying database');
            const last30Days = new Date();
            last30Days.setDate(last30Days.getDate() - 30);

            const flaggedVehicles = await prisma.importRecord.groupBy({
                by: ['created_at'],
                _count: {
                    id: true
                },
                where: {
                    clearance_status: "Flagged",
                    created_at: {
                        gte: last30Days
                    }
                },
                orderBy: {
                    created_at: 'asc'
                }
            });

            const result = flaggedVehicles.map(record => ({
                date: record.created_at.toISOString().split('T')[0],
                count: record._count.id
            }));

            // Cache the flagged vehicles data
            await redis.setEx(cacheKey, CHART_CACHE_EXPIRATION, JSON.stringify(result));
            return result;
        } catch (error) {
            console.error("Error fetching flagged vehicles for the last 30 days:", error);
            throw new Error("Failed to fetch flagged vehicles for the last 30 days");
        }
    },

    async dvlaDashboard() {
        try {
            const cacheKey = 'dashboard:dvla';
            const cachedData = await redis.get(cacheKey);

            if (cachedData) {
                console.log('Returning cached DVLA dashboard data');
                return JSON.parse(cachedData);
            }

            console.log('No cached DVLA dashboard data found, fetching from database');

            // Get basic counts (these might be cached individually)
            const totalNumberOfRegisteredVehicles = await this.getTotalVehicles();

            // Get inspection count with caching
            const totalNumberOfInspections = await this.getTotalInspections();

            // Get theft reports count with caching
            const totalNumberOfTheftReports = await this.getTotalTheftReports();

            // Get 6-month data with caching
            const last6MonthInspection = await this.getLast6MonthInspections();
            const last6MonthVehicleRegistrations = await this.getLast6MonthVehicleRegistrations();

            const dashboardData = {
                totalNumberOfRegisteredVehicles,
                totalNumberOfInspections,
                totalNumberOfTheftReports,
                last6MonthInspection,
                last6MonthVehicleRegistrations
            };

            // Cache the complete DVLA dashboard data
            await redis.setEx(cacheKey, DASHBOARD_CACHE_EXPIRATION, JSON.stringify(dashboardData));
            return dashboardData;
        } catch (error) {
            console.error("Error fetching DVLA dashboard data:", error);
            throw new Error("Failed to fetch DVLA dashboard data");
        }
    },

    async getTotalInspections() {
        try {
            const cacheKey = 'dashboard:total-inspections';
            const cachedData = await redis.get(cacheKey);

            if (cachedData) {
                console.log('Returning cached total inspections count');
                return parseInt(cachedData);
            }

            console.log('No cached inspections data found, querying database');
            const totalNumberOfInspections = await prisma.dVLAInspection.count();

            // Cache the count
            await redis.setEx(cacheKey, COUNT_CACHE_EXPIRATION, totalNumberOfInspections.toString());
            return totalNumberOfInspections;
        } catch (error) {
            console.error("Error fetching total inspections:", error);
            throw new Error("Failed to fetch total inspections");
        }
    },

    async getTotalTheftReports() {
        try {
            const cacheKey = 'dashboard:total-theft-reports';
            const cachedData = await redis.get(cacheKey);

            if (cachedData) {
                console.log('Returning cached total theft reports count');
                return parseInt(cachedData);
            }

            console.log('No cached theft reports data found, querying database');
            const totalNumberOfTheftReports = await prisma.theftReport.count();

            // Cache the count
            await redis.setEx(cacheKey, COUNT_CACHE_EXPIRATION, totalNumberOfTheftReports.toString());
            return totalNumberOfTheftReports;
        } catch (error) {
            console.error("Error fetching total theft reports:", error);
            throw new Error("Failed to fetch total theft reports");
        }
    },

    async getLast6MonthInspections() {
        try {
            const cacheKey = 'dashboard:6month-inspections';
            const cachedData = await redis.get(cacheKey);

            if (cachedData) {
                console.log('Returning cached 6-month inspections data');
                return JSON.parse(cachedData);
            }

            console.log('No cached 6-month inspections data found, querying database');
            const last6Months = new Date();
            last6Months.setMonth(last6Months.getMonth() - 6);

            const inspections = await prisma.dVLAInspection.findMany({
                where: {
                    created_at: {
                        gte: last6Months
                    }
                },
                select: {
                    created_at: true,
                    vin: true
                }
            });

            const result = this.groupByMonth(inspections).map(item => ({
                month: item.month,
                inspections: item.count
            }));

            // Cache the 6-month inspections data
            await redis.setEx(cacheKey, CHART_CACHE_EXPIRATION, JSON.stringify(result));
            return result;
        } catch (error) {
            console.error("Error fetching 6-month inspections data:", error);
            throw new Error("Failed to fetch 6-month inspections data");
        }
    },

    async getLast6MonthVehicleRegistrations() {
        try {
            const cacheKey = 'dashboard:6month-registrations';
            const cachedData = await redis.get(cacheKey);

            if (cachedData) {
                console.log('Returning cached 6-month vehicle registrations data');
                return JSON.parse(cachedData);
            }

            console.log('No cached 6-month registrations data found, querying database');
            const last6Months = new Date();
            last6Months.setMonth(last6Months.getMonth() - 6);

            const vehicles = await prisma.vehicle.findMany({
                where: {
                    created_at: {
                        gte: last6Months
                    }
                },
                select: {
                    created_at: true,
                    vin: true
                }
            });

            const result = this.groupByMonth(vehicles).map(item => ({
                month: item.month,
                registrations: item.count
            }));

            // Cache the 6-month registrations data
            await redis.setEx(cacheKey, CHART_CACHE_EXPIRATION, JSON.stringify(result));
            return result;
        } catch (error) {
            console.error("Error fetching 6-month vehicle registrations data:", error);
            throw new Error("Failed to fetch 6-month vehicle registrations data");
        }
    },

    // Helper methods
    generateLast6Months(): string[] {
        const months = [];
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
            'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

        for (let i = 5; i >= 0; i--) {
            const date = new Date();
            date.setMonth(date.getMonth() - i);
            months.push(monthNames[date.getMonth()]);
        }
        return months;
    },

    groupByMonth(records: Array<{ created_at: Date; vin: string }>): Array<{ month: string; count: number }> {
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
            'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

        const grouped: { [key: string]: number } = {};
        records.forEach(record => {
            const monthName = monthNames[record.created_at.getMonth()];
            grouped[monthName] = (grouped[monthName] || 0) + 1;
        });

        const last6MonthNames = this.generateLast6Months();
        return last6MonthNames.map(month => ({
            month,
            count: grouped[month] || 0
        }));
    }
};