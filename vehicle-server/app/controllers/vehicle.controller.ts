
import { Response, Request } from "express";
import { VehicleModel } from "../models/vehicle.model";
import { BucketService } from "../services/bucket.service";
import { decodeVinCombined } from "../services/decodeVIN.service";
import { vehicleHistoryOutsideGhana } from "../services/vehicleHistory.service";

const bucketService = new BucketService();
const vehicleModel = new VehicleModel();

export class VehicleController {

    private getAuthToken(req: Request): string | undefined {
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith('Bearer ')) {
            return authHeader.substring(7); // Remove 'Bearer ' prefix
        }
        return undefined;
    }

    async createVehicle(req: Request, res: Response): Promise<void> {
        try {
            console.log("Creating vehicle with data:", req.body);

            const vehicle = await vehicleModel.createVehicle(req.body);
            res.status(201).json(vehicle);
        } catch (error) {
            console.error("Error creating vehicle:", error);
            res.status(500).json({ error: "Failed to create vehicle" });
        }
    }

    async getVehicleByVin(req: Request, res: Response): Promise<void> {
        try {
            const vehicle = await vehicleModel.getVehicleByVin(req.params.vin);
            if (vehicle) {
                res.status(200).json(vehicle);
            } else {
                res.status(404).json({ error: "Vehicle not found" });
            }
        } catch (error) {
            console.error("Error retrieving vehicle:", error);
            res.status(500).json({ error: "Failed to retrieve vehicle" });
        }
    }

    async updateVehicle(req: Request, res: Response): Promise<void> {
        try {
            const vehicle = await vehicleModel.updateVehicle(req.params.vin, req.body);
            res.status(200).json(vehicle);
        } catch (error) {
            console.error("Error updating vehicle:", error);
            res.status(500).json({ error: "Failed to update vehicle" });
        }
    }

    async deleteVehicle(req: Request, res: Response): Promise<void> {
        try {
            const vehicle = await vehicleModel.deleteVehicle(req.params.vin);
            res.status(200).json(vehicle);
        } catch (error) {
            console.error("Error deleting vehicle:", error);
            res.status(500).json({ error: "Failed to delete vehicle" });
        }
    }

    async getAllVehicles(req: Request, res: Response): Promise<void> {
        try {
            const vehicles = await vehicleModel.getAllVehicles();
            console.log("Returning vehicles:", vehicles);
            res.status(200).json(vehicles);
        } catch (error) {
            console.error("Error retrieving vehicles:", error);
            res.status(500).json({ error: "Failed to retrieve vehicles" });
        }
    }

    async searchVehicles(req: Request, res: Response): Promise<void> {
        try {
            const searchTerm = req.query.query as string;
            console.log("Searching vehicles with term:", searchTerm);
            if (!searchTerm) {
                res.status(400).json({ error: "Search term is required" });
                return;
            }

            const vehicles = await vehicleModel.searchVehicles(searchTerm);
            res.status(200).json(vehicles);
        } catch (error) {
            console.error("Error searching vehicles:", error);
            res.status(500).json({ error: "Failed to search vehicles" });
        }
    }

    async getRecentlySearchedVinsData(req: Request, res: Response): Promise<void> {
        try {
            const vehicles = await vehicleModel.getRecentlySearchedVinData();
            res.status(200).json(vehicles);
        } catch (error) {
            console.error("Error retrieving recently searched VINs:", error);
            res.status(500).json({ error: "Failed to retrieve recently searched VINs" });
        }
    }

    async getVehicleByCCVR(req: Request, res: Response): Promise<void> {
        try {
            const ccvr = req.query.ccvr as string;
            if (!ccvr) {
                res.status(400).json({ error: "CCVR is required" });
                return;
            }
            const vehicle = await vehicleModel.getVehicleByCCVR(ccvr);
            if (vehicle) {
                res.status(200).json(vehicle);
            } else {
                res.status(404).json({ error: "Vehicle not found" });
            }
        } catch (error) {
            console.error("Error retrieving vehicle by CCVR:", error);
            res.status(500).json({ error: "Failed to retrieve vehicle by CCVR" });
        }
    }

    async uploadImage(req: Request, res: Response): Promise<void> {
        try {
            const { vin, bucketName } = req.body;
            const file = req.file;

            if (!file) {
                res.status(400).json({ error: "No file uploaded" });
                return;
            }

            if (!vin) {
                res.status(400).json({ error: "VIN is required" });
                return;
            }

            if (!bucketName) {
                res.status(400).json({ error: "Bucket name is required" });
                return;
            }

            const token = this.getAuthToken(req);
            if (!token) {
                res.status(401).json({ error: "Authentication token is required" });
                return;
            }

            const fileBuffer = file.buffer;
            const result = await bucketService.uploadFile(bucketName, fileBuffer, vin, token);

            res.status(200).json({
                message: "File uploaded successfully",
                url: result.url,
                filePath: result.filePath
            });

        } catch (error) {
            console.error("Error uploading image:", error);

            // Handle authentication errors
            if (error instanceof Error && (error.message.includes('not authenticated') || error.message.includes('Invalid authentication'))) {
                res.status(401).json({ error: "Authentication required" });
                return;
            }

            res.status(500).json({ error: error instanceof Error ? error.message : "Failed to upload image" });
        }
    }

    async uploadMultipleImages(req: Request, res: Response): Promise<void> {
        try {
            const { vin, bucketName } = req.body;
            const files = req.files as Express.Multer.File[];

            if (!files || files.length === 0) {
                res.status(400).json({ error: "No files uploaded" });
                return;
            }

            if (!vin || !bucketName) {
                res.status(400).json({ error: "VIN and bucket name are required" });
                return;
            }

            const token = this.getAuthToken(req);
            if (!token) {
                res.status(401).json({ error: "Authentication token is required" });
                return;
            }

            const fileBuffers = files.map(file => file.buffer);

            const results = await bucketService.uploadMultipleFiles(bucketName, fileBuffers, vin, token);

            res.status(200).json({
                message: `${files.length} files uploaded successfully`,
                results
            });

        } catch (error) {
            console.error("Error uploading multiple images:", error);

            if (error instanceof Error && (error.message.includes('not authenticated') || error.message.includes('Invalid authentication'))) {
                res.status(401).json({ error: "Authentication required" });
                return;
            }

            res.status(500).json({ error: error instanceof Error ? error.message : "Failed to upload images" });
        }
    }

    async deleteImage(req: Request, res: Response): Promise<void> {
        try {
            const { bucketName, filePath } = req.body;

            if (!bucketName || !filePath) {
                res.status(400).json({ error: "Bucket name and file path are required" });
                return;
            }

            const token = this.getAuthToken(req);
            if (!token) {
                res.status(401).json({ error: "Authentication token is required" });
                return;
            }

            await bucketService.deleteFile(bucketName, filePath, token);

            res.status(200).json({ message: "File deleted successfully" });

        } catch (error) {
            console.error("Error deleting image:", error);

            if (error instanceof Error && (error.message.includes('not authenticated') || error.message.includes('Invalid authentication'))) {
                res.status(401).json({ error: "Authentication required" });
                return;
            }

            res.status(500).json({ error: error instanceof Error ? error.message : "Failed to delete image" });
        }
    }

    async createDVLAInspection(req: Request, res: Response): Promise<void> {
        try {
            const inspectionData = req.body;

            console.log(inspectionData)

            if (!inspectionData.vin || !inspectionData.inspection_date || !inspectionData.inspection_location) {
                res.status(400).json({ error: "VIN, inspection date, and location are required" });
                return;
            }

            console.log("Creating DVLA inspection with data:", inspectionData);

            const inspection = await vehicleModel.createVehicleInspection(inspectionData);

            console.log("DVLA inspection created successfully:", inspection);
            res.status(201).json(inspection);

        } catch (error) {
            console.error("Error creating DVLA inspection:", error);
            res.status(500).json({ error: "Failed to create DVLA inspection" });
        }
    }

    async getAllBookedInspections(req: Request, res: Response): Promise<void> {
        try {
            const inspections = await vehicleModel.getAllBookedInspections();
            res.status(200).json(inspections);
        } catch (error) {
            console.error("Error retrieving all booked inspections:", error);
            res.status(500).json({ error: "Failed to retrieve booked inspections" });
        }
    }

    async updateInspection(req: Request, res: Response): Promise<void> {
        try {
            const inspectionId = req.params.id;
            const inspectionData = req.body;

            if (!inspectionId || !inspectionData) {
                res.status(400).json({ error: "Inspection ID and data are required" });
                return;
            }

            console.log("Updating DVLA inspection with ID:", inspectionId, "and data:", inspectionData);

            const updatedInspection = await vehicleModel.updateInspection(inspectionId, inspectionData);

            console.log("DVLA inspection updated successfully:", updatedInspection);
            res.status(200).json(updatedInspection);

        } catch (error) {
            console.error("Error updating DVLA inspection:", error);
            res.status(500).json({ error: "Failed to update DVLA inspection" });
        }
    }

    async getVehicleByLicensePlate(req: Request, res: Response): Promise<void> {
        try {
            const licensePlate = req.query.licensePlate as string;
            if (!licensePlate) {
                res.status(400).json({ error: "License plate is required" });
                return;
            }
            const vehicle = await vehicleModel.getVehicleByLicensePlate(licensePlate);
            if (vehicle) {
                res.status(200).json(vehicle);
            } else {
                res.status(404).json({ error: "Vehicle not found" });
            }
        } catch (error) {
            console.error("Error retrieving vehicle by license plate:", error);
            res.status(500).json({ error: "Failed to retrieve vehicle by license plate" });
        }
    }


    async decodeVIn(req: Request, res: Response): Promise<void> {
        try {
            const vin = req.params.vin as string;
            if (!vin) {
                res.status(400).json({ error: "VIN is required" });
                return;
            }

            const decodedData = await decodeVinCombined(vin);
            res.status(200).json(decodedData);
        } catch (error) {
            console.error("Error decoding VIN:", error);
            res.status(500).json({ error: "Failed to decode VIN" });
        }
    }

    async getVehicleHistoryOutsideGhana(req: Request, res: Response): Promise<void> {
        try {
            const vin = req.params.vin as string;
            if (!vin) {
                res.status(400).json({ error: "VIN is required" });
                return;
            }

            const history = await vehicleHistoryOutsideGhana(vin);
            res.status(200).json(history);
        } catch (error) {
            console.error("Error retrieving vehicle history outside Ghana:", error);
            res.status(500).json({ error: "Failed to retrieve vehicle history outside Ghana" });
        }
    }

}