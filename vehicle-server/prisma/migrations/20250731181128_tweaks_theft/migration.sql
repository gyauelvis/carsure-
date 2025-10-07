/*
  Warnings:

  - A unique constraint covering the columns `[vin,license_plate]` on the table `Vehicle` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateEnum
CREATE TYPE "TheftStatus" AS ENUM ('PENDING', 'CONFIRMED', 'REJECTED', 'FLAGGED_REVIEW', 'RESOLVED');

-- CreateTable
CREATE TABLE "TheftReport" (
    "id" UUID NOT NULL,
    "vin" TEXT,
    "ownerID" UUID,
    "licensePlate" TEXT,
    "relationship" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "contactInfo" TEXT,
    "status" "TheftStatus" NOT NULL DEFAULT 'PENDING',
    "submittedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "confirmedAt" TIMESTAMP(3),
    "expiresAt" TIMESTAMP(3),
    "confirmedByOwner" BOOLEAN,
    "vehicleImage" TEXT[],

    CONSTRAINT "TheftReport_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TheftReport_id_key" ON "TheftReport"("id");

-- CreateIndex
CREATE INDEX "TheftReport_licensePlate_idx" ON "TheftReport"("licensePlate");

-- CreateIndex
CREATE INDEX "TheftReport_vin_idx" ON "TheftReport"("vin");

-- CreateIndex
CREATE UNIQUE INDEX "Vehicle_vin_license_plate_key" ON "Vehicle"("vin", "license_plate");

-- AddForeignKey
ALTER TABLE "TheftReport" ADD CONSTRAINT "TheftReport_ownerID_fkey" FOREIGN KEY ("ownerID") REFERENCES "VehicleOwner"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TheftReport" ADD CONSTRAINT "TheftReport_vin_licensePlate_fkey" FOREIGN KEY ("vin", "licensePlate") REFERENCES "Vehicle"("vin", "license_plate") ON DELETE SET NULL ON UPDATE CASCADE;
