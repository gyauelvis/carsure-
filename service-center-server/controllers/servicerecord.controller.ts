import { ServiceRecordModel } from "../models/service-record.model";
import { Request, Response } from "express";

const serviceRecordModel = new ServiceRecordModel();

export class ServiceRecordController {
    async createServiceRecord(req: Request, res: Response): Promise<void> {
        try {
            const data = req.body;
            const serviceRecord = await serviceRecordModel.createServiceRecord(data);
            res.status(201).json(serviceRecord);
        } catch (error) {
            console.error("Error creating service record:", error);
            res.status(500).json({ error: "Failed to create service record" });
        }
    }

    async getServiceRecordById(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;
            const serviceRecord = await serviceRecordModel.getServiceRecordById(id);
            if (!serviceRecord) {
                res.status(404).json({ error: "Service record not found" });
                return;
            }
            res.json(serviceRecord);
        } catch (error) {
            console.error("Error fetching service record:", error);
            res.status(500).json({ error: "Failed to fetch service record" });
        }
    }

    async getAllServicesRecordedByVin(req: Request, res: Response): Promise<void> {
        try {
            const { vin } = req.params;
            const services = await serviceRecordModel.getAllServicesRecordedByVin(vin);
            res.status(200).json(services);
        } catch (error) {
            console.error("Error fetching services by VIN:", error);
            res.status(500).json({ error: "Failed to fetch services by VIN" });
        }
    }

    async updateServiceRecord(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;
            const data = req.body;
            const updatedServiceRecord = await serviceRecordModel.updateServiceRecord(id, data);
            res.json(updatedServiceRecord);
        } catch (error) {
            console.error("Error updating service record:", error);
            res.status(500).json({ error: "Failed to update service record" });
        }
    }

    async deleteServiceRecord(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;
            const deletedServiceRecord = await serviceRecordModel.deleteServiceRecord(id);
            res.json(deletedServiceRecord);
        } catch (error) {
            console.error("Error deleting service record:", error);
            res.status(500).json({ error: "Failed to delete service record" });
        }
    }

    async getAllServiceRecords(req: Request, res: Response): Promise<void> {
        try {
            const records = await serviceRecordModel.getAllServiceRecords();
            res.json(records);
        } catch (error) {
            console.error("Error fetching all service records:", error);
            res.status(500).json({ error: "Failed to fetch all service records" });
        }
    }

    async getAllRelatedVINImages(req: Request, res: Response): Promise<void> {
        try {
            console.log("Fetching all images related to VIN:", req.params.id);
            if (!req.params.id) {
                res.status(400).json({ error: "VIN is required" });
                return;
            }
            const images = await serviceRecordModel.getAllVINRelatedImages(req.params.id);
            res.status(200).json(images);
        } catch (error) {
            console.error("Error fetching images:", error);
            res.status(500).json({ error: "Error fetching images:" });
        }
    }
}