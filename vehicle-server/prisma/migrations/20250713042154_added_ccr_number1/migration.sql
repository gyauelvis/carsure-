/*
  Warnings:

  - Made the column `ccvr_id` on table `Vehicle` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Vehicle" ALTER COLUMN "ccvr_id" SET NOT NULL;
