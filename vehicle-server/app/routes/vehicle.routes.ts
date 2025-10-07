import { Router } from "express";
import multer from "multer";
import { VehicleController } from "../controllers/vehicle.controller";

const router = Router();
const vehicleController = new VehicleController();


const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(null, false);
        }
    }
});


const uploadMultiple = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 10
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(null, false);
        }
    }
});


router.get("/search", vehicleController.searchVehicles.bind(vehicleController));
router.get('/search/recent-search', vehicleController.getRecentlySearchedVinsData.bind(vehicleController));

router.get("/ccvr", vehicleController.getVehicleByCCVR.bind(vehicleController));

router.post("/image/upload", upload.single('file'), vehicleController.uploadImage.bind(vehicleController));
router.post("/images/upload", uploadMultiple.array('files', 10), vehicleController.uploadMultipleImages.bind(vehicleController));
router.delete("/image/delete", vehicleController.deleteImage.bind(vehicleController));

router.post("/inspection", vehicleController.createDVLAInspection.bind(vehicleController));
router.get("/inspection", vehicleController.getAllBookedInspections.bind(vehicleController));
router.put('/inspection/:id', vehicleController.updateInspection.bind(vehicleController));


router.get("/decode/:vin", vehicleController.decodeVIn.bind(vehicleController));
router.get("/history/:vin", vehicleController.getVehicleHistoryOutsideGhana.bind(vehicleController));

router.post("/", vehicleController.createVehicle.bind(vehicleController));
router.get("/", vehicleController.getAllVehicles.bind(vehicleController));
router.get("/:vin", vehicleController.getVehicleByVin.bind(vehicleController));
router.get("/license/:license", vehicleController.getVehicleByLicensePlate.bind(vehicleController));

router.put("/:vin", vehicleController.updateVehicle.bind(vehicleController));
router.delete("/:vin", vehicleController.deleteVehicle.bind(vehicleController));

export default router;