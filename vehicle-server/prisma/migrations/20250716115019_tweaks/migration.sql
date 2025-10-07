/*
  Warnings:

  - You are about to drop the column `inspector_id` on the `DVLAInspection` table. All the data in the column will be lost.
  - You are about to drop the `DVLAInspector` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `updated_at` to the `DVLAInspection` table without a default value. This is not possible if the table is not empty.
  - Made the column `inspection_location` on table `DVLAInspection` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "DVLAInspection" DROP CONSTRAINT "DVLAInspection_inspector_id_fkey";

-- AlterTable
ALTER TABLE "DVLAInspection" DROP COLUMN "inspector_id",
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL,
ALTER COLUMN "odometer_reading_km" DROP NOT NULL,
ALTER COLUMN "inspection_location" SET NOT NULL;

-- DropTable
DROP TABLE "DVLAInspector";
