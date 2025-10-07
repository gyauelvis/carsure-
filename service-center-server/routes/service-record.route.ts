import { Router } from "express";
import { ServiceRecordController } from "../controllers/servicerecord.controller";

const router = Router();
const serviceRecordController = new ServiceRecordController();

router.get("/", serviceRecordController.getAllServiceRecords.bind(serviceRecordController));
router.post("/", serviceRecordController.createServiceRecord.bind(serviceRecordController));

router.get('/vin-images/:id', serviceRecordController.getAllRelatedVINImages.bind(serviceRecordController));
router.get("/vin/:vin", serviceRecordController.getAllServicesRecordedByVin.bind(serviceRecordController));
router.get("/:id", serviceRecordController.getServiceRecordById.bind(serviceRecordController));
router.put("/:id", serviceRecordController.updateServiceRecord.bind(serviceRecordController));
router.delete("/:id", serviceRecordController.deleteServiceRecord.bind(serviceRecordController));


export default router;