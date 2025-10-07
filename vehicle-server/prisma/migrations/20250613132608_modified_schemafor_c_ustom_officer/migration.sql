/*
  Warnings:

  - A unique constraint covering the columns `[email]` on the table `CustomsOfficer` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `password` to the `CustomsOfficer` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `CustomsOfficer` table without a default value. This is not possible if the table is not empty.
  - Added the required column `user_name` to the `CustomsOfficer` table without a default value. This is not possible if the table is not empty.
  - Made the column `email` on table `CustomsOfficer` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "CustomsOfficer" ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "password" VARCHAR(255) NOT NULL,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "user_name" TEXT NOT NULL,
ALTER COLUMN "email" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "CustomsOfficer_email_key" ON "CustomsOfficer"("email");
