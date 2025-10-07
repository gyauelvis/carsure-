/*
  Warnings:

  - You are about to drop the column `odometerReadings` on the `ServiceRecord` table. All the data in the column will be lost.
  - You are about to drop the `ChecklistItem` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ChecklistItemOnServiceRecord` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `DiagnosticCode` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `DiagnosticCodeOnServiceRecord` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Part` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `PartOnServiceRecord` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ServiceType` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ServiceTypeOnServiceRecord` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `odometerReading` to the `ServiceRecord` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "ChecklistItemOnServiceRecord" DROP CONSTRAINT "ChecklistItemOnServiceRecord_checklistItemId_fkey";

-- DropForeignKey
ALTER TABLE "ChecklistItemOnServiceRecord" DROP CONSTRAINT "ChecklistItemOnServiceRecord_serviceRecordId_fkey";

-- DropForeignKey
ALTER TABLE "DiagnosticCodeOnServiceRecord" DROP CONSTRAINT "DiagnosticCodeOnServiceRecord_diagnosticCodeId_fkey";

-- DropForeignKey
ALTER TABLE "DiagnosticCodeOnServiceRecord" DROP CONSTRAINT "DiagnosticCodeOnServiceRecord_serviceRecordId_fkey";

-- DropForeignKey
ALTER TABLE "PartOnServiceRecord" DROP CONSTRAINT "PartOnServiceRecord_partId_fkey";

-- DropForeignKey
ALTER TABLE "PartOnServiceRecord" DROP CONSTRAINT "PartOnServiceRecord_serviceRecordId_fkey";

-- DropForeignKey
ALTER TABLE "ServiceTypeOnServiceRecord" DROP CONSTRAINT "ServiceTypeOnServiceRecord_serviceRecordId_fkey";

-- DropForeignKey
ALTER TABLE "ServiceTypeOnServiceRecord" DROP CONSTRAINT "ServiceTypeOnServiceRecord_serviceTypeId_fkey";

-- AlterTable
ALTER TABLE "ServiceRecord" DROP COLUMN "odometerReadings",
ADD COLUMN     "checklistItems" TEXT[],
ADD COLUMN     "diagnosticCodes" TEXT[],
ADD COLUMN     "odometerReading" TEXT NOT NULL,
ADD COLUMN     "partsReplaced" TEXT[],
ADD COLUMN     "serviceTypes" TEXT[],
ALTER COLUMN "updatedAt" DROP DEFAULT;

-- DropTable
DROP TABLE "ChecklistItem";

-- DropTable
DROP TABLE "ChecklistItemOnServiceRecord";

-- DropTable
DROP TABLE "DiagnosticCode";

-- DropTable
DROP TABLE "DiagnosticCodeOnServiceRecord";

-- DropTable
DROP TABLE "Part";

-- DropTable
DROP TABLE "PartOnServiceRecord";

-- DropTable
DROP TABLE "ServiceType";

-- DropTable
DROP TABLE "ServiceTypeOnServiceRecord";
