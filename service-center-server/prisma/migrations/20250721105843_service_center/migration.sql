/*
  Warnings:

  - Added the required column `serviceCenterId` to the `ServiceRecord` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "ServiceRecord" ADD COLUMN     "serviceCenterId" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "ServiceCenter" (
    "id" TEXT NOT NULL,
    "businessName" TEXT NOT NULL,
    "businessRegistrationNumber" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "region" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "gpsCoordinates" TEXT,
    "ownerName" TEXT NOT NULL,
    "ghanaCardNumber" TEXT NOT NULL,
    "services" TEXT[],
    "licenseDocument" TEXT,
    "preferredUsername" TEXT NOT NULL,
    "portalEmail" TEXT NOT NULL,
    "termsAccepted" BOOLEAN NOT NULL DEFAULT false,
    "status" TEXT NOT NULL DEFAULT 'Pending',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ServiceCenter_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ServiceCenter_businessRegistrationNumber_key" ON "ServiceCenter"("businessRegistrationNumber");

-- CreateIndex
CREATE UNIQUE INDEX "ServiceCenter_email_key" ON "ServiceCenter"("email");

-- CreateIndex
CREATE UNIQUE INDEX "ServiceCenter_preferredUsername_key" ON "ServiceCenter"("preferredUsername");

-- CreateIndex
CREATE UNIQUE INDEX "ServiceCenter_portalEmail_key" ON "ServiceCenter"("portalEmail");

-- AddForeignKey
ALTER TABLE "ServiceRecord" ADD CONSTRAINT "ServiceRecord_serviceCenterId_fkey" FOREIGN KEY ("serviceCenterId") REFERENCES "ServiceCenter"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
