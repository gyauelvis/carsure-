-- CreateEnum
CREATE TYPE "TransferStatus" AS ENUM ('INITIATED', 'APPROVED', 'REJECTED', 'COMPLETED');

-- CreateEnum
CREATE TYPE "TransferType" AS ENUM ('SALE', 'GIFT', 'INHERITANCE', 'BUSINESS_TRANSFER', 'INSURANCE_CLAIM', 'AUCTION');

-- CreateTable
CREATE TABLE "OwnershipTransferRequest" (
    "id" TEXT NOT NULL,
    "vin" TEXT NOT NULL,
    "currentOwnerNationalId" TEXT NOT NULL,
    "newOwnerNationalId" TEXT NOT NULL,
    "transferType" "TransferType" NOT NULL,
    "transferReason" TEXT NOT NULL,
    "transferDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" "TransferStatus" NOT NULL DEFAULT 'INITIATED',
    "currentOwnerName" TEXT NOT NULL,
    "currentOwnerPhone" TEXT NOT NULL,
    "currentOwnerEmail" TEXT,
    "newOwnerName" TEXT NOT NULL,
    "newOwnerPhone" TEXT NOT NULL,
    "newOwnerEmail" TEXT,
    "newOwnerAddress" JSONB NOT NULL,
    "processedBy" TEXT,
    "processedAt" TIMESTAMP(3),
    "rejectionReason" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "OwnershipTransferRequest_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TransferApproval" (
    "id" TEXT NOT NULL,
    "transferRequestId" TEXT NOT NULL,
    "approverRole" TEXT NOT NULL,
    "approverId" TEXT NOT NULL,
    "approverName" TEXT NOT NULL,
    "approvalStatus" TEXT NOT NULL,
    "approvalDate" TIMESTAMP(3),
    "comments" TEXT,
    "documentsChecked" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TransferApproval_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "OwnershipTransferRequest_vin_idx" ON "OwnershipTransferRequest"("vin");

-- CreateIndex
CREATE INDEX "OwnershipTransferRequest_currentOwnerNationalId_idx" ON "OwnershipTransferRequest"("currentOwnerNationalId");

-- CreateIndex
CREATE INDEX "OwnershipTransferRequest_newOwnerNationalId_idx" ON "OwnershipTransferRequest"("newOwnerNationalId");

-- CreateIndex
CREATE INDEX "OwnershipTransferRequest_status_idx" ON "OwnershipTransferRequest"("status");

-- CreateIndex
CREATE INDEX "OwnershipTransferRequest_transferDate_idx" ON "OwnershipTransferRequest"("transferDate");

-- CreateIndex
CREATE INDEX "TransferApproval_transferRequestId_idx" ON "TransferApproval"("transferRequestId");

-- CreateIndex
CREATE INDEX "TransferApproval_approvalStatus_idx" ON "TransferApproval"("approvalStatus");

-- AddForeignKey
ALTER TABLE "TransferApproval" ADD CONSTRAINT "TransferApproval_transferRequestId_fkey" FOREIGN KEY ("transferRequestId") REFERENCES "OwnershipTransferRequest"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
