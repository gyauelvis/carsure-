import { Request, Response } from "express";
import { ServiceCenterModel } from "../models/service-center.model";

const serviceCenterModel = new ServiceCenterModel();

export class ServiceCenterController {
    createServiceCenter = async (req: Request, res: Response): Promise<void> => {
        try {
            const serviceCenterData = req.body;
            const newServiceCenter = await serviceCenterModel.createServiceCenter(serviceCenterData);
            res.status(201).json(newServiceCenter);
        } catch (error) {
            console.error("Error creating service center:", error);
            res.status(500).json({ error: "Failed to create service center" });
        }
    }

    getServiceCenterById = async (req: Request, res: Response): Promise<void> => {
        const { id } = req.params;

        try {
            const serviceCenter = await serviceCenterModel.getServiceCenterById(id);
            if (!serviceCenter) {
                res.status(404).json({ error: "Service center not found" });
                return;
            }
            res.status(200).json(serviceCenter);
        } catch (error) {
            console.error("Error fetching service center by ID:", error);
            res.status(500).json({ error: "Failed to fetch service center" });
        }
    }

    updateServiceCenter = async (req: Request, res: Response): Promise<void> => {
        const { id } = req.params;
        const updates = req.body;
        try {
            const updatedServiceCenter = await serviceCenterModel.updateServiceCenter(id, updates);
            if (!updatedServiceCenter) {
                res.status(404).json({ error: "Service center not found" });
                return;
            }
            res.status(200).json(updatedServiceCenter);
        } catch (error) {
            console.error("Error updating service center:", error);
            res.status(500).json({ error: "Failed to update service center" });
        }
    }

    getAllServiceCenters = async (req: Request, res: Response): Promise<void> => {
        try {
            const serviceCenters = await serviceCenterModel.getAllServiceCenters();
            res.status(200).json(serviceCenters);
        } catch (error) {
            console.error("Error fetching all service centers:", error);
            res.status(500).json({ error: "Failed to fetch service centers" });
        }
    }

    deleteServiceCenter = async (req: Request, res: Response): Promise<void> => {
        const { id } = req.params;
        try {
            const deletedServiceCenter = await serviceCenterModel.deleteServiceCenter(id);
            if (!deletedServiceCenter) {
                res.status(404).json({ error: "Service center not found" });
                return;
            }
            res.status(200).json({ message: "Service center deleted successfully" });
        } catch (error) {
            console.error("Error deleting service center:", error);
            res.status(500).json({ error: "Failed to delete service center" });
        }
    }

    getServiceCenterByEmailAndUserName = async (req: Request, res: Response): Promise<void> => {
        const { email, username } = req.query as { email: string; username: string };
        try {
            const serviceCenter = await serviceCenterModel.getServiceCenterByEmailAndUserName(email, username);
            if (!serviceCenter) {
                res.status(404).json({ error: "Service center not found" });
                return;
            }
            res.status(200).json(serviceCenter);
        } catch (error) {
            console.error("Error fetching service center by email and username:", error);
            res.status(500).json({ error: "Failed to fetch service center" });
        }
    }
}