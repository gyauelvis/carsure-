import { Router } from "express";
import { DashboardController } from "../controllers/dashboard.controller";  


const router = Router();
const dashboardController = new DashboardController();

router.get("/stats", dashboardController.getDashboardStats);
router.get("/recent-services", dashboardController.getRecentServices);
router.get("/service-distribution", dashboardController.getServiceDistribution);

export default router;