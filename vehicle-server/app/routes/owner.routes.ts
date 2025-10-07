import { Router } from "express";
import { OwnerController } from "../controllers/owner.controller";

const ownerController = new OwnerController();
const router = Router();

router.get("/", ownerController.getAllOwners.bind(ownerController));
router.post("/", ownerController.createOwner.bind(ownerController));
router.post("/ownership-history", ownerController.createOwnershipHistory.bind(ownerController));
router.get("/ownership-history/:vin", ownerController.getOwnershipHistoryByVin.bind(ownerController));
router.put("/ownership-history/:id", ownerController.updateOwnershipHistory.bind(ownerController));

router.get("/:id", ownerController.getOwnerById.bind(ownerController));
router.delete("/:id", ownerController.deleteOwner.bind(ownerController));
router.put("/:id", ownerController.updateOwner.bind(ownerController));

export default router;