import { Request, Response } from "express";
import { sendOwnershipTransferInitiationLink } from "../service/transfer-mail";
import { z } from 'zod'
import { ownershipTransferRecordModel } from "../model/ownership-transfer";
import { verifyTransferToken, isTokenExpired } from "../../utils/jwt";
import { createClient } from 'redis';

const redis = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6381'
});
redis.connect().catch(err => {
    console.error("Failed to connect to Redis:", err);
});


const ownershipTransferModel = new ownershipTransferRecordModel();

export const InitiateTransferBodySchema = z.object({
    vehicleIdentifier: z.string().min(1, { message: "Vehicle identifier is required." }),
    currentOwnerName: z.string().min(1, { message: "Current owner name is required." }),
    currentOwnerEmail: z.string().email({ message: "Valid email is required." }),
    currentOwnerNationalId: z.string().min(1, { message: "National ID is required." }),
    ccvr: z.string().min(1, { message: "CCVR ID is required." }),
    newOwnerName: z.string().optional(),
    newOwnerEmail: z.string().email().optional(),
    newOwnerNationalId: z.string().optional(),
    newOwnerPhone: z.string().optional(),
    newOwnerID: z.string().optional(),
    newOwnerAddress: z.object({
        street: z.string().optional(),
        city: z.string().optional(),
        state: z.string().optional(),
        zip: z.string().optional(),
    }).optional(),
});

export class OwnershipTransferClass {
    async initiateTransfer(req: Request, res: Response) {
        try {

            const validationResult = InitiateTransferBodySchema.safeParse(req.body);


            if (!validationResult.success) {
                return res.status(400).json({
                    error: "Invalid request data",
                    details: validationResult.error.flatten().fieldErrors
                });
            }

            const cacheKey = `ownership_transfer:${validationResult.data?.vehicleIdentifier}:${req.body.currentOwnerEmail}`;
            const cachedTransferRequest = await redis.get(cacheKey);

            if (cachedTransferRequest) {
                console.log("Found existing transfer request in cache:", cachedTransferRequest);
                return res.status(208).json({
                    message: "Already sent",
                    id: cachedTransferRequest
                })
            }

            const { vehicleIdentifier, currentOwnerName, currentOwnerEmail, ccvr } = validationResult.data;
            console.log("Initiating ownership transfer for vehicle:", ccvr);
            const newTransferRequest = await ownershipTransferModel.createOwnershipTransferRecord(validationResult.data);

            if (!newTransferRequest) {
                return res.status(400).json({
                    error: "Invalid request data",
                });
            }

            if (typeof newTransferRequest === 'string') {
                console.log("Ownership transfer request already exists for this vehicle and owner.");
                console.log("Sending initiation link for existing request...");
                console.log("Current Owner Email:", currentOwnerEmail);

                console.log("New Transfer Request ID:", newTransferRequest);
                await sendOwnershipTransferInitiationLink(
                    currentOwnerEmail,
                    currentOwnerName,
                    vehicleIdentifier,
                    ccvr,
                    newTransferRequest
                );

                await redis.set(cacheKey, newTransferRequest, {
                    EX: 24 * 60 * 60
                });

                return res.status(200).json({
                    message: "Ownership transfer initiation link sent successfully. Check your email.",
                    transferRequestId: newTransferRequest
                });
            }

            const transferLinkId = typeof newTransferRequest !== 'string' && newTransferRequest.id;

            console.log("New transfer request created with ID:", transferLinkId);

            await sendOwnershipTransferInitiationLink(
                currentOwnerEmail,
                currentOwnerName,
                vehicleIdentifier,
                ccvr,
                newTransferRequest.id
            );


            await redis.set(cacheKey, newTransferRequest.id, {
                EX: 24 * 60 * 60
            });
            return res.status(200).json({
                message: "Ownership transfer initiation link sent successfully. Check your email.",
                transferRequestId: transferLinkId
            });

        } catch (error) {
            console.error("Error initiating ownership transfer:", error);
            return res.status(500).json({ error: "Failed to initiate ownership transfer and send email." });
        }
    }
    async getOwnershipTransferRecordById(req: Request, res: Response) {
        const { id } = req.params;
        try {
            const transferRecord = await ownershipTransferModel.getOwnershipTransferRecordById(id);
            if (!transferRecord) {
                return res.status(404).json({ error: "Ownership transfer record not found." });
            }
            return res.status(200).json(transferRecord);
        } catch (error) {
            console.error("Error retrieving ownership transfer record:", error);
            return res.status(500).json({ error: "Failed to retrieve ownership transfer record." });
        }
    }

    async updateOwnershipTransferRecord(req: Request, res: Response) {
        const { id } = req.params;
        const data = req.body;

        try {
            const updatedRecord = await ownershipTransferModel.updateOwnershipTransferRecord(id, data);
            return res.status(200).json(updatedRecord);
        } catch (error) {
            console.error("Error updating ownership transfer record:", error);
            return res.status(500).json({ error: "Failed to update ownership transfer record." });
        }
    }

    async verifyTransferToken(req: Request, res: Response) {
        const { token } = req.params;

        try {
            if (isTokenExpired(token)) {
                return res.status(401).json({
                    valid: false,
                    error: "token_expired",
                    message: "Transfer link has expired for security reasons."
                });
            }

            const transferRecord = verifyTransferToken(token);

            if (!transferRecord) {
                return res.status(401).json({
                    valid: false,
                    error: "invalid_token",
                    message: "Invalid or malformed transfer token."
                });
            }

            return res.status(200).json({
                valid: true,
                data: transferRecord,
                message: "Token verified successfully"
            });

        } catch (error) {
            console.error("Error verifying ownership transfer token:", error);
            if (error.name === 'TokenExpiredError') {
                return res.status(401).json({
                    valid: false,
                    error: "token_expired",
                    message: "Transfer link has expired."
                });
            }

            if (error.name === 'JsonWebTokenError') {
                return res.status(401).json({
                    valid: false,
                    error: "invalid_token",
                    message: "Invalid transfer token format."
                });
            }

            if (error.name === 'NotBeforeError') {
                return res.status(401).json({
                    valid: false,
                    error: "invalid_token",
                    message: "Token not yet valid."
                });
            }

            return res.status(500).json({
                valid: false,
                error: "server_error",
                message: "Failed to verify ownership transfer token."
            });
        }
    }
}