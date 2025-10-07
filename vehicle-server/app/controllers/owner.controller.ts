import { OwnerModel } from "../models/owner.model";
import { Response, Request } from "express";

const ownerModel = new OwnerModel();

export class OwnerController {
    async createOwner(req: Request, res: Response): Promise<void> {
        try {
            console.log('controller in owner')
            const owner = await ownerModel.createVehicleOwner(req.body);
            res.status(201).json(owner);
        } catch (error) {
            console.log(error)
            res.status(500).json({ error: "Failed to create owner" });
        }
    }

    async getOwnerById(req: Request, res: Response): Promise<void> {
        try {
            const owner = await ownerModel.getVehicleOwnerById(req.params.id);
            if (owner) {
                res.status(200).json(owner);
            } else {
                res.status(404).json({ error: "Owner not found" });
            }
        } catch (error) {
            res.status(500).json({ error: "Failed to retrieve owner" });
        }
    }

    async updateOwner(req: Request, res: Response): Promise<void> {
        try {
            console.log("Updating owner with ID:", req.params.id, "and data:", req.body);
            const owner = await ownerModel.updateVehicleOwner(req.params.id, req.body);

            res.status(200).json(owner);
        } catch (error) {
            res.status(500).json({ error: "Failed to update owner" });
        }
    }

    async deleteOwner(req: Request, res: Response): Promise<void> {
        try {
            const owner = await ownerModel.deleteVehicleOwner(req.params.id);
            res.status(200).json(owner);
        } catch (error) {
            res.status(500).json({ error: "Failed to delete owner" });
        }
    }

    async getAllOwners(req: Request, res: Response): Promise<void> {
        try {
            const owners = await ownerModel.getAllVehicleOwners();
            res.status(200).json(owners);
        } catch (error) {
            res.status(500).json({ error: "Failed to retrieve owners" });
        }
    }

    async createOwnershipHistory(req: Request, res: Response): Promise<void> {
        try {
            const ownershipHistory = await ownerModel.createOwnershipHistory(req.body);
            res.status(201).json(ownershipHistory);
        } catch (error) {
            res.status(500).json({ error: "Failed to create ownership history" });
        }
    }

    async getOwnershipHistoryByVin(req: Request, res: Response): Promise<void> {
        try {
            const history = await ownerModel.getOwnershipHistoryByVin(req.params.vin);
            if (history.length > 0) {
                res.status(200).json(history);
            } else {
                res.status(404).json({ error: "No ownership history found for this VIN" });
            }
        } catch (error) {
            res.status(500).json({ error: "Failed to retrieve ownership history" });
        }
    }

    async updateOwnershipHistory(req: Request, res: Response): Promise<void> {
        try {
            const updatedHistory = await ownerModel.updateOwnershipHistory(req.params.id, req.body);
            res.status(200).json(updatedHistory);
        } catch (error) {
            res.status(500).json({ error: "Failed to update ownership history" });
        }
    }
}