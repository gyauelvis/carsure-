import { Router } from "express";
import { ServiceCenterController } from "../controllers/serviceCenter.controller";

const router = Router();
const serviceCenterController = new ServiceCenterController();

router.get('/get-service-center-by-email-and-username', serviceCenterController.getServiceCenterByEmailAndUserName);
router.get("/", serviceCenterController.getAllServiceCenters);
router.post("/", serviceCenterController.createServiceCenter);
router.get("/:id", serviceCenterController.getServiceCenterById);
router.put("/:id", serviceCenterController.updateServiceCenter);
router.delete("/:id", serviceCenterController.deleteServiceCenter);


export default router;