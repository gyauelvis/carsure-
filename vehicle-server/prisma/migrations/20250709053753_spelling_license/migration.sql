/*
  Warnings:

  - You are about to drop the column `licens_plate` on the `Vehicle` table. All the data in the column will be lost.
  - You are about to drop the column `registration_date` on the `Vehicle` table. All the data in the column will be lost.
  - You are about to drop the column `registration_number` on the `Vehicle` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[license_plate]` on the table `Vehicle` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "Vehicle_licens_plate_key";

-- DropIndex
DROP INDEX "Vehicle_registration_number_key";

-- AlterTable
ALTER TABLE "Vehicle" DROP COLUMN "licens_plate",
DROP COLUMN "registration_date",
DROP COLUMN "registration_number",
ADD COLUMN     "license_plate" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Vehicle_license_plate_key" ON "Vehicle"("license_plate");
