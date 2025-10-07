import { PrismaClient, TransferStatus, TransferType } from "../../generated/prisma";
const prisma = new PrismaClient();

export class DashboardModel {
    async getDashboardData() {
        try {
            const totalRequests = await prisma.ownershipTransferRequest.count();
            const pendingRequests = await prisma.ownershipTransferRequest.count({
                where: { status: TransferStatus.INITIATED }
            });
            const rejectedRequests = await prisma.ownershipTransferRequest.count({
                where: { status: TransferStatus.REJECTED }
            });
            const completedToday = await prisma.ownershipTransferRequest.count({
                where: {
                    status: TransferStatus.COMPLETED,
                    createdAt: {
                        gte: new Date(new Date().setHours(0, 0, 0, 0)) // Start of today
                    }
                }
            });

            const totalCompleted = await prisma.ownershipTransferRequest.count({
                where: { status: TransferStatus.COMPLETED }
            });

            const salesCount = await prisma.ownershipTransferRequest.count({
                where: { transferType: TransferType.SALE }
            });
            const giftCount = await prisma.ownershipTransferRequest.count({
                where: { transferType: TransferType.GIFT }
            });
            const auctionCount = await prisma.ownershipTransferRequest.count({
                where: { transferType: TransferType.AUCTION }
            });
            const inheritanceCount = await prisma.ownershipTransferRequest.count({
                where: { transferType: TransferType.INHERITANCE }
            });
            const insuranceCount = await prisma.ownershipTransferRequest.count({
                where: { transferType: TransferType.INSURANCE_CLAIM }
            });
            const businessCount = await prisma.ownershipTransferRequest.count({
                where: { transferType: TransferType.BUSINESS_TRANSFER }
            });

            return {
                totalRequests,
                pendingRequests,
                rejectedRequests,
                completedToday,
                totalCompleted,
                transferTypes: {
                    sales: salesCount,
                    gifts: giftCount,
                    auctions: auctionCount,
                    inheritances: inheritanceCount,
                    insuranceClaims: insuranceCount,
                    businessTransfers: businessCount
                }
            };
        } catch (error) {
            console.error("Error in getDashboardData:", error);
            throw new Error("Failed to retrieve dashboard data.");
        }
    }

    async getAllPendingTransfers() {
        try {
            return await prisma.ownershipTransferRequest.findMany({
                where: { status: TransferStatus.INITIATED },
                orderBy: { createdAt: 'desc' },
                take: 5
            });
        } catch (error) {
            console.error("Error in getAllPendingTransfers:", error);
            throw new Error("Failed to retrieve pending transfers.");
        }
    }


    async dvlaDashboard() {
        try {
            const allOwnershipTransfers = await prisma.ownershipTransferRequest.count();
            const last6Months = new Date();
            last6Months.setMonth(last6Months.getMonth() - 6);

            const transferRecords = await prisma.ownershipTransferRequest.findMany({
                where: {
                    createdAt: {
                        gte: last6Months
                    }
                },
                select: {
                    createdAt: true
                }
            });

            interface MonthlyCount {
                month: string;
                count: number;
            }

            const generateLast6Months = (): string[] => {
                const months: string[] = [];
                const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

                for (let i = 5; i >= 0; i--) {
                    const date = new Date();
                    date.setMonth(date.getMonth() - i);
                    months.push(monthNames[date.getMonth()]);
                }
                return months;
            };

            const groupByMonth = (records: { createdAt: Date }[]): MonthlyCount[] => {
                const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

                const grouped: { [key: string]: number } = {};
                records.forEach(record => {
                    const monthName = monthNames[record.createdAt.getMonth()];
                    grouped[monthName] = (grouped[monthName] || 0) + 1;
                });

                const last6MonthNames = generateLast6Months();
                return last6MonthNames.map(month => ({
                    month,
                    count: grouped[month] || 0
                }));
            };

            return {
                allOwnershipTransfers,
                last6MonthTransfers: groupByMonth(transferRecords).map(item => ({
                    month: item.month,
                    transfers: item.count 
                })),
            };
        } catch (error) {
            console.error("Error in dvlaDashboard:", error);
            throw new Error("Failed to retrieve DVLA dashboard data.");
        }
    }
}