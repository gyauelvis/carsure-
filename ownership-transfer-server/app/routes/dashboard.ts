import { Router } from "express";
import { DashboardController } from "../controller/dashboard";
const router = Router();
const dashboardController = new DashboardController();


router.get('/', dashboardController.getDashboardData.bind(dashboardController));
router.get('/pending-transfers', dashboardController.getAllPendingTransfers.bind(dashboardController));
router.get('/dvla', dashboardController.getDVLADashboardData.bind(dashboardController));

export default router;