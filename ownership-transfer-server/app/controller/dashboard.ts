import { Request, Response } from "express";
import { DashboardModel } from "../model/dashboard";

const dashboardModel = new DashboardModel();

export class DashboardController {
    async getDashboardData(req: Request, res: Response) {
        try {
            const data = await dashboardModel.getDashboardData();
            return res.status(200).json(data);
        } catch (error) {
            console.error("Error in getDashboardData:", error);
            return res.status(500).json({ error: "Failed to retrieve dashboard data." });
        }

    }

    async getAllPendingTransfers(req: Request, res: Response) {
        try {
            const pendingTransfers = await dashboardModel.getAllPendingTransfers();
            return res.status(200).json(pendingTransfers);
        } catch (error) {
            console.error("Error in getAllPendingTransfers:", error);
            return res.status(500).json({ error: "Failed to retrieve pending transfers." });
        }
    }

    async getDVLADashboardData(req: Request, res: Response) {
        try {
            const data = await dashboardModel.dvlaDashboard();
            return res.status(200).json(data);
        } catch (error) {
            console.error("Error in getDVLADashboardData:", error);
            return res.status(500).json({ error: "Failed to retrieve DVLA dashboard data." });
        }
    }
}