/*
  Warnings:

  - You are about to drop the column `VehiclelicensePlate` on the `TheftReport` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "TheftReport" DROP CONSTRAINT "TheftReport_vehicleID_VehiclelicensePlate_fkey";

-- DropIndex
DROP INDEX "TheftReport_VehiclelicensePlate_idx";

-- AlterTable
ALTER TABLE "TheftReport" DROP COLUMN "VehiclelicensePlate",
ADD COLUMN     "vehiclelicensePlate" TEXT;

-- CreateIndex
CREATE INDEX "TheftReport_vehiclelicensePlate_idx" ON "TheftReport"("vehiclelicensePlate");

-- AddForeignKey
ALTER TABLE "TheftReport" ADD CONSTRAINT "TheftReport_vehicleID_vehiclelicensePlate_fkey" FOREIGN KEY ("vehicleID", "vehiclelicensePlate") REFERENCES "Vehicle"("vin", "license_plate") ON DELETE SET NULL ON UPDATE CASCADE;
