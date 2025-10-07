import { Router } from "express";
import { DashboardController } from "../controllers/dashboard.controller";

const router = Router();

router.get("/", DashboardController.getDashboardData.bind(DashboardController));
router.get("/dvla", DashboardController.getDVLADashboardData.bind(DashboardController));

export default router;