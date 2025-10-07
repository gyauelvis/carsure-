/*
  Warnings:

  - The `status` column on the `ServiceCenter` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "ServiceCenterStatus" AS ENUM ('PENDING', 'APPROVED', 'SUSPENDED', 'REJECTED');

-- DropIndex
DROP INDEX "ServiceCenter_email_key";

-- AlterTable
ALTER TABLE "ServiceCenter" DROP COLUMN "status",
ADD COLUMN     "status" "ServiceCenterStatus" NOT NULL DEFAULT 'PENDING';

-- CreateIndex
CREATE INDEX "ServiceCenter_businessRegistrationNumber_idx" ON "ServiceCenter"("businessRegistrationNumber");

-- CreateIndex
CREATE INDEX "ServiceCenter_email_idx" ON "ServiceCenter"("email");

-- CreateIndex
CREATE INDEX "ServiceCenter_status_idx" ON "ServiceCenter"("status");

-- CreateIndex
CREATE INDEX "ServiceRecord_dateOfService_idx" ON "ServiceRecord"("dateOfService");

-- CreateIndex
CREATE INDEX "ServiceRecord_category_idx" ON "ServiceRecord"("category");
