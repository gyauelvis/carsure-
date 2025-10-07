/*
  Warnings:

  - You are about to drop the `CustomsOfficer` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[licens_plate]` on the table `Vehicle` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "ImportRecord" DROP CONSTRAINT "ImportRecord_officer_id_fkey";

-- AlterTable
ALTER TABLE "Vehicle" ADD COLUMN     "licens_plate" TEXT;

-- DropTable
DROP TABLE "CustomsOfficer";

-- CreateIndex
CREATE UNIQUE INDEX "Vehicle_licens_plate_key" ON "Vehicle"("licens_plate");

-- CreateIndex
CREATE INDEX "vin_idx" ON "Vehicle"("vin");
