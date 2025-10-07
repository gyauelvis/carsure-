/*
  Warnings:

  - You are about to drop the column `contactInfo` on the `TheftReport` table. All the data in the column will be lost.
  - You are about to drop the column `licensePlate` on the `TheftReport` table. All the data in the column will be lost.
  - You are about to drop the column `vin` on the `TheftReport` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "TheftReport" DROP CONSTRAINT "TheftReport_vin_licensePlate_fkey";

-- DropIndex
DROP INDEX "TheftReport_licensePlate_idx";

-- DropIndex
DROP INDEX "TheftReport_vin_idx";

-- AlterTable
ALTER TABLE "TheftReport" DROP COLUMN "contactInfo",
DROP COLUMN "licensePlate",
DROP COLUMN "vin",
ADD COLUMN     "VehiclelicensePlate" TEXT,
ADD COLUMN     "email" TEXT,
ADD COLUMN     "phone" TEXT,
ADD COLUMN     "vehicleID" TEXT;

-- CreateIndex
CREATE INDEX "TheftReport_vehicleID_idx" ON "TheftReport"("vehicleID");

-- CreateIndex
CREATE INDEX "TheftReport_VehiclelicensePlate_idx" ON "TheftReport"("VehiclelicensePlate");

-- CreateIndex
CREATE INDEX "TheftReport_id_idx" ON "TheftReport"("id");

-- AddForeignKey
ALTER TABLE "TheftReport" ADD CONSTRAINT "TheftReport_vehicleID_VehiclelicensePlate_fkey" FOREIGN KEY ("vehicleID", "VehiclelicensePlate") REFERENCES "Vehicle"("vin", "license_plate") ON DELETE SET NULL ON UPDATE CASCADE;
