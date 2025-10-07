import { Router } from "express";
import { OwnershipTransferClass } from "../controller/ownership-transfer";

const router = Router();
const ownership = new OwnershipTransferClass();

router.get('/verify/:token', ownership.verifyTransferToken.bind(ownership));
router.post('/initiate', ownership.initiateTransfer.bind(ownership))
router.put('/update/:id', ownership.updateOwnershipTransferRecord.bind(ownership));

export default router;