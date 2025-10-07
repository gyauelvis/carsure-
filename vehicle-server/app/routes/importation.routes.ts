import { Router } from "express";
import { ImportationController } from "../controllers/importation.controller";
import { CustomsOfficerController } from "../controllers/importation.controller";

const router = Router();
const importationController = new ImportationController();
const customsOfficerController = new CustomsOfficerController();

console.log("Importation routes initialized");

router.post("/customs-officer", customsOfficerController.createCustomsOfficer.bind(customsOfficerController));
router.get("/customs-officer", customsOfficerController.getAllCustomOfficers.bind(customsOfficerController));
router.get("/customs-officer/:id", customsOfficerController.getCustomsOfficerById.bind(customsOfficerController));
// router.put("/customs-officer/:id", customsOfficerController.updateCustomsOfficer.bind(customsOfficerController));
// router.delete("/customs-officer/:id", customsOfficerController.deleteCustomsOfficer.bind(customsOfficerController));
router.post("/customs-officer/signin", customsOfficerController.signInCustomsOfficer.bind(customsOfficerController));

router.get('/vin/:id', importationController.getImportRecordByVehicleVIN.bind(importationController));
router.post("/", importationController.createImportation.bind(importationController));
router.get("/", importationController.getAllImportations.bind(importationController));
router.get("/:id", importationController.getImportationById.bind(importationController));
router.put("/:id", importationController.updateImportation.bind(importationController));
router.delete("/:id", importationController.deleteImportation.bind(importationController));

export default router;