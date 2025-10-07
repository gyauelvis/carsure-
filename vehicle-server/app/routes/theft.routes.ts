import { Router } from "express";
import { TheftController } from "../controllers/theft.controller";

const theftController = new TheftController();
const router = Router();


router.post('/', theftController.createTheftReport.bind(theftController));
router.get('/', theftController.getAllTheftReports.bind(theftController));

router.get('/owner/:ownerId', theftController.getTheftReportByOwnerID.bind(theftController));

router.get('/auth/:token', theftController.isOwnerAuthorizedToViewReport.bind(theftController));
router.post('/confirm/:id', theftController.confirmTheft.bind(theftController));
router.post('/reject/:id', theftController.rejectTheft.bind(theftController));
router.get('/vin/:vin', theftController.getTheftReportsByVIN.bind(theftController));

router.get('/vin/:vin', theftController.getTheftReportsByVIN.bind(theftController));
router.get('/:id', theftController.getTheftReportById.bind(theftController));
router.put('/:id', theftController.updateTheftReport.bind(theftController));
router.delete('/:id', theftController.deleteTheftReport.bind(theftController));


export default router;