import { Router } from "express";
import { BucketService } from "../services/bucket.service";
import { Request, Response } from "express";

const router = Router();
const bucketService = new BucketService();

export class VehicleImagesController {
    constructor() {
        console.log("VehicleImagesController initialized");
    }
    
    async uploadImage(req: Request, res: Response): Promise<void> {
        console.log("Uploading image with data:", req.body);
        try {
            console.log("Request body:", req.body);
            console.log("Request file:", req.file);

            const { vin, bucketName } = req.body;
            const file = req.file as File | undefined;

            console.log("file:", file);

            if (!file) {
                res.status(400).json({ error: "No file uploaded" });
                return;
            }

            const { url } = await bucketService.uploadFile(bucketName, file, vin);
            res.status(200).json({ message: "File uploaded successfully", url });
        } catch (error) {
            console.error("Error uploading image:", error);
            res.status(500).json({ error: "Failed to upload image" });
        }
    }
}



export default router;