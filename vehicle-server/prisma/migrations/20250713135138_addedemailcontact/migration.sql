/*
  Warnings:

  - Added the required column `importer_email` to the `ImportRecord` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "ImportRecord" ADD COLUMN     "importer_email" TEXT NOT NULL;
