import { Request, Response } from "express";
import { ImportationModel, CustomsOfficerModel } from "../models/importation.model";
import { getAllCustomsOfficersFromSupabase } from "../services/admin.service";
import { createClient } from "redis";

const redis = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6381'
});


redis.connect().catch(err => {
    console.error("Failed to connect to Redis:", err);
});

const importationModel = new ImportationModel();
const customsOfficerModel = new CustomsOfficerModel();

export class ImportationController {

    async createImportation(req: Request, res: Response): Promise<void> {
        console.log("Creating importation with data:", req.body);
        try {
            const importation = await importationModel.createImportRecord(req.body);
            console.log("Importation created successfully:", importation);
            res.status(201).json(importation);
        } catch (error) {
            console.error("Error creating importation:", error);
            res.status(500).json({ error: "Failed to create importation" });
        }
    }


    async getImportationById(req: Request, res: Response): Promise<void> {
        try {
            const importation = await importationModel.getImportRecordById(req.params.id);
            if (importation) {
                res.status(200).json(importation);
            } else {
                res.status(404).json({ error: "Importation not found" });
            }
        } catch (error) {
            res.status(500).json({ error: "Failed to retrieve importation" });
        }
    }

    async updateImportation(req: Request, res: Response): Promise<void> {
        try {
            const importation = await importationModel.updateImportRecord(req.params.id, req.body);
            res.status(200).json(importation);
        } catch (error) {
            res.status(500).json({ error: "Failed to update importation" });
        }
    }

    async deleteImportation(req: Request, res: Response): Promise<void> {
        try {
            const importation = await importationModel.deleteImportRecord(req.params.id);
            res.status(200).json(importation);
        } catch (error) {
            res.status(500).json({ error: "Failed to delete importation" });
        }
    }

    async getAllImportations(req: Request, res: Response): Promise<void> {
        console.log("➡️Entered getAllImportations");
        try {
            const imports = await importationModel.getAllImportRecords();
            console.log("Successfully fetched imports:", imports.length);
            console.log("Import records:", imports);
            res.status(200).json(imports);
        } catch (error) {
            console.error("Error in getAllImportations:", error);
            res.status(500).json({ error: "Failed to retrieve importations" });
        }
    }

    async getImportRecordByVehicleVIN(req: Request, res: Response): Promise<void> {
        const vehicle_vin = req.params.id;
        if (!vehicle_vin) {
            res.status(400).json({ error: "Vehicle VIN is required" });
            return;
        }
        try {
            const importRecord = await importationModel.getImportRecordByVIN(vehicle_vin);
            if (importRecord) {
                res.status(200).json(importRecord);
            } else {
                res.status(404).json({ error: "Import record not found for the given VIN" });
            }
        } catch (error) {
            console.error("Error retrieving import record by VIN:", error);
            res.status(500).json({ error: "Failed to retrieve import record" });
        }
    }

}


export class CustomsOfficerController {
    constructor() {
        console.log("CustomsOfficerController initialized");
    }

    async createCustomsOfficer(req: Request, res: Response): Promise<void> {
        console.log("Creating customs officer with data:", req.body);
        try {
            const officer = await customsOfficerModel.createCustomsOfficer(req.body);
            res.status(201).json(officer);
        } catch (error) {
            res.status(500).json({ error: "Failed to create customs officer" });
        }
    }

    async signInCustomsOfficer(req: Request, res: Response): Promise<void> {
        console.log("Signing in customs officer with data:", req.body);
        const { email, password } = req.body;
        try {
            console.log("Signing in customs officer with email:", email);
            const officer = await customsOfficerModel.signInCustomsOfficer(email, password);
            if (officer) {
                res.status(200).json(officer);
            } else {
                res.status(401).json({ error: "Invalid email or password" });
            }
        } catch (error) {
            res.status(500).json({ error: "Failed to sign in customs officer" });
        }
    }

    async getCustomsOfficerById(req: Request, res: Response): Promise<void> {
        try {
            const officer = await customsOfficerModel.getCustomsOfficerById(req.params.id);
            if (officer) {
                res.status(200).json(officer);
            } else {
                res.status(404).json({ error: "Customs officer not found" });
            }
        } catch (error) {
            res.status(500).json({ error: "Failed to retrieve customs officer" });
        }
    }

    // async updateCustomsOfficer(req: Request, res: Response): Promise<void> {
    //     try {
    //         const officer = await customsOfficerModel.updateCustomsOfficer(req.params.id, req.body);
    //         res.status(200).json(officer);
    //     } catch (error) {
    //         res.status(500).json({ error: "Failed to update customs officer" });
    //     }
    // }
    // async deleteCustomsOfficer(req: Request, res: Response): Promise<void> {
    //     try {
    //         const officer = await customsOfficerModel.deleteCustomsOfficer(req.params.id);
    //         res.status(200).json(officer);
    //     } catch (error) {
    //         res.status(500).json({ error: "Failed to delete customs officer" });
    //     }
    // }

    async getAllCustomOfficers(req: Request, res: Response): Promise<void> {
        try {
            const cachedData = await redis.get('users');
            if (cachedData) {
                console.log("Returning cached data users");
                res.status(200).json(JSON.parse(cachedData));
                return;
            }

            console.log('anfa')
            const officers = await getAllCustomsOfficersFromSupabase();
            await redis.setEx('users', 120, JSON.stringify(officers));
            console.log("Successfully fetched officers:", officers.length);
            res.status(200).json(officers);
        } catch (error) {
            console.error("Error in getAllCustomOfficers:", error); // Add this line
            res.status(500).json({ error: "Failed to retrieve customs officers" });
        }
    }

}

