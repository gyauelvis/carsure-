import { Request, Response } from "express";
import { DashboardService } from "../models/dashboard.model";

export class DashboardController {
    getDashboardStats = async (req: Request, res: Response): Promise<void> => {
        try {
            const stats = await new DashboardService().getDashboardStats();
            res.status(200).json(stats);
        } catch (error) {
            console.error("Error fetching dashboard stats:", error);
            res.status(500).json({ error: "Failed to fetch dashboard stats" });
        }
    }

    getRecentServices = async (req: Request, res: Response): Promise<void> => {
        const limit = parseInt(req.query.limit as string) || 5;
        try {
            const services = await new DashboardService().getRecentServices(limit);
            res.status(200).json(services);
        } catch (error) {
            console.error("Error fetching recent services:", error);
            res.status(500).json({ error: "Failed to fetch recent services" });
        }
    }

    getServiceDistribution = async (req: Request, res: Response): Promise<void> => {
        try {
            const distribution = await new DashboardService().getServiceDistribution();
            res.status(200).json(distribution);
        } catch (error) {
            console.error("Error fetching service distribution:", error);
            res.status(500).json({ error: "Failed to fetch service distribution" });
        }
    }


}