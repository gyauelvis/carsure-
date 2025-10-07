import { Request, Response } from 'express';
import { dashboardModel } from '../models/dashboard.model';

export const DashboardController = {
    async getDashboardData(req: Request, res: Response): Promise<void> {
        try {
            const data = await dashboardModel.getDashboardData();
            res.status(200).json(data);
        } catch (error) {
            console.error("Error fetching dashboard data:", error);
            res.status(500).json({ error: "Failed to fetch dashboard data" });
        }
    },
    async getDVLADashboardData(req: Request, res: Response): Promise<void> {
        try {
            const data = await dashboardModel.dvlaDashboard();
            res.status(200).json(data);
        } catch (error) {
            console.error("Error fetching DVLA dashboard data:", error);
            res.status(500).json({ error: "Failed to fetch DVLA dashboard data" });
        }
    },
}