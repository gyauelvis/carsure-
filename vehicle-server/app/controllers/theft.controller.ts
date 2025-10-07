import { Request, Response } from "express";
import { TheftModel } from "../models/theft.model";
import { createClient } from "redis";
import { verifyTransferToken, isTokenExpired } from "../utils/jwt";
import { report } from "process";

const DEFAULT_EXPIRATION = 60 * 2;

const redis = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6381'
});
redis.connect().catch(err => {
    console.error("Failed to connect to Redis:", err);
});

const theftModel = new TheftModel();

export class TheftController {
    async createTheftReport(req: Request, res: Response): Promise<void> {
        try {
            console.log('Received request to create theft report with data:', req.body);
            const theftReport = await theftModel.createTheftReport(req.body);
            if (typeof theftReport === 'string') {
                res.status(208).json({ already: true });
                return;
            }
            res.status(201).json(theftReport);
        } catch (error) {
            res.status(500).json({ error: "Failed to create theft report" });
        }
    }

    async getTheftReportById(req: Request, res: Response): Promise<void> {
        try {
            const theftReport = await theftModel.getTheftReportById(req.params.id);
            if (!theftReport) {
                res.status(404).json({ error: "Theft report not found" });
                return;
            }
            res.status(200).json(theftReport);
        } catch (error) {
            res.status(500).json({ error: "Failed to retrieve theft report" });
        }
    }

    async updateTheftReport(req: Request, res: Response): Promise<void> {
        try {
            const theftReport = await theftModel.updateTheftReport(req.params.id, req.body);
            if (!theftReport) {
                res.status(404).json({ error: "Theft report not found" });
                return;
            }
            res.status(200).json(theftReport);
        } catch (error) {
            res.status(500).json({ error: "Failed to update theft report" });
        }
    }

    async deleteTheftReport(req: Request, res: Response): Promise<void> {
        try {
            const theftReport = await theftModel.deleteTheftReport(req.params.id);
            if (!theftReport) {
                res.status(404).json({ error: "Theft report not found" });
                return;
            }
            res.status(200).json(theftReport);
        } catch (error) {
            res.status(500).json({ error: "Failed to delete theft report" });
        }
    }

    async getTheftReportByOwnerID(req: Request, res: Response): Promise<void> {
        try {
            const theftReports = await theftModel.getTheftReportByOwnerID(req.params.ownerId);
            if (theftReports.length === 0) {
                res.status(404).json({ error: "No theft reports found for this owner" });
                return;
            }
            res.status(200).json(theftReports);
        } catch (error) {
            res.status(500).json({ error: "Failed to retrieve theft reports" });
        }
    }

    async getTheftReportsByVIN(req: Request, res: Response): Promise<void> {
        try {
            const theftReports = await theftModel.getTheftReportsByVIN(req.params.vin);
            if (theftReports.length === 0) {
                res.status(404).json({ error: "No theft reports found for this VIN" });
                return;
            }
            res.status(200).json(theftReports);
        } catch (error) {
            res.status(500).json({ error: "Failed to retrieve theft reports" });
        }
    }

    async confirmTheft(req: Request, res: Response): Promise<void> {
        try {
            const id = req.params.id;
            if (!id) {
                res.status(400).json({
                    success: false,
                    message: 'Theft report ID is required'
                });
                return;
            }

            const reponse = await theftModel.confirmTheft(id, req.body);
            if (!reponse) {
                res.status(404).json({
                    success: false,
                    message: 'Theft report not found'
                });
                return;
            }

            res.json({
                success: true,
                message: 'Theft confirmed successfully. Authorities have been notified.',
                report: reponse
            });

        } catch (error) {
            console.error('Error confirming theft:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to confirm theft'
            });
        }
    }


    async rejectTheft(req: Request, res: Response): Promise<void> {
        try {
            const id = req.params.id;
            if (!id) {
                res.status(400).json({
                    success: false,
                    message: 'Theft report ID is required'
                });
                return;
            }
            const response = await theftModel.rejectTheft(id);

            if (!response) {
                res.status(404).json({
                    success: false,
                    message: 'Theft report not found'
                });
                return;
            }

            res.json({
                success: true,
                message: 'Report rejected successfully. Thank you for your response.',
                report: response
            });

        } catch (error) {
            console.error('Error rejecting theft:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to reject theft report'
            });
        }
    }

    async isOwnerAuthorizedToViewReport(req: Request, res: Response): Promise<void> {
        try {
            const { token } = req.params;
            const decodedToken = verifyTransferToken(token);

            if (!token || isTokenExpired(token) || !decodedToken) {
                res.status(400).json({
                    success: false,
                    message: 'Invalid or expired authorization token'
                });
                return;
            }

            const getReport = await theftModel.getTheftReportById(decodedToken.id);
            if (!getReport) {
                res.status(404).json({
                    success: false,
                    message: 'Theft report not found'
                });
                return;
            }

            if (getReport.ownerID !== decodedToken.ownerID) {
                res.status(403).json({
                    success: false,
                    message: 'You are not authorized to view this report'
                });
                return;
            }

            res.json({ authorized: decodedToken, success: true, message: "You are authorized to view this report", report: getReport });
        } catch (error) {
            console.error('Error verifying owner authorization:', error);
            res.status(500).json({ success: false, message: "Failed to verify owner authorization" });
        }
    }


    async getTheftReportByVIN(req: Request, res: Response): Promise<void> {
        try {
            const theftReports = await theftModel.getTheftReportsByVIN(req.params.vin);
            if (theftReports.length === 0) {
                res.status(404).json({ error: "No theft reports found for this VIN" });
                return;
            }
            res.status(200).json(theftReports);
        } catch (error) {
            res.status(500).json({ error: "Failed to retrieve theft reports by VIN" });
        }
        
    }

    async getAllTheftReports(req: Request, res: Response): Promise<void> {
        try {
            const theftReports = await theftModel.getAllTheftReports();
            console.log('okaaa')
            if (theftReports.length === 0) {
                res.status(404).json({ error: "No theft reports found" });
                return;
            }
            res.status(200).json(theftReports);
        } catch (error) {
            res.status(500).json({ error: "Failed to retrieve theft reports" });
        }
    }

}