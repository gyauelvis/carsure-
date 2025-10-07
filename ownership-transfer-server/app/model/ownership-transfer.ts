import { PrismaClient, TransferStatus, TransferType, OwnershipTransferRequest } from "../../generated/prisma"
import { z } from 'zod'
import { InitiateTransferBodySchema } from "../controller/ownership-transfer";
import { sendOwnershipTransferCompletionNotification } from "../service/transfer-mail";

const prisma = new PrismaClient()

export class ownershipTransferRecordModel {
    async createOwnershipTransferRecord(data: z.infer<typeof InitiateTransferBodySchema>): Promise<OwnershipTransferRequest | null | string> {
        try {

            const isAlreadyExists = await prisma.ownershipTransferRequest.findFirst({
                where: {
                    vin: data.vehicleIdentifier,
                    currentOwnerNationalId: data.currentOwnerNationalId,
                    status: TransferStatus.INITIATED,
                },
            });

            if (isAlreadyExists) {
                console.log("Ownership transfer request already exists for this vehicle and owner.");
                console.log(isAlreadyExists.id)
                return isAlreadyExists.id;
            }

            const newTransferRequest = await prisma.ownershipTransferRequest.create({
                data: {
                    vin: data.vehicleIdentifier,
                    currentOwnerNationalId: data.currentOwnerNationalId,
                    newOwnerNationalId: '',
                    transferReason: 'Vehicle sale',
                    status: TransferStatus.INITIATED,
                    currentOwnerName: data.currentOwnerName,
                    currentOwnerPhone: '',
                    currentOwnerEmail: data.currentOwnerEmail,
                    newOwnerName: '',
                    newOwnerPhone: '',
                    newOwnerAddress: {},
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    transferType: TransferType.SALE
                },
            });
            return newTransferRequest;
        } catch (e) {
            console.log(e);
            throw new Error(e);
        }



    }

    async getOwnershipTransferRecordById(id: string): Promise<OwnershipTransferRequest | null> {
        try {
            return await prisma.ownershipTransferRequest.findUnique({
                where: { id },
            });
        } catch (error) {
            console.error("Error in getOwnershipTransferRecordById:", error);
            throw new Error(`Failed to retrieve ownership transfer record with ID ${id}.`);
        }
    }

    async updateOwnershipTransferRecord(id: string, data: Partial<OwnershipTransferRequest>): Promise<OwnershipTransferRequest> {
        try {
            const response = await prisma.ownershipTransferRequest.update({
                where: { id },
                data
            });
            
            if (response.status === TransferStatus.COMPLETED && response.currentOwnerEmail && response.newOwnerEmail) {
                await sendOwnershipTransferCompletionNotification(response.currentOwnerEmail , response.newOwnerEmail , response.currentOwnerName, response.newOwnerName, response.vin, response.transferDate.toISOString(), response.id);
            }
            return response;
        } catch (error) {
            console.error("Error in updateOwnershipTransferRecord:", error);
            throw new Error(`Failed to update ownership transfer record with ID ${id}.`);
        }
    }
}