/*
  Warnings:

  - Added the required column `role` to the `CustomsOfficer` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "CustomsOfficer" ADD COLUMN     "is_active" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "last_login" TIMESTAMP(3),
ADD COLUMN     "last_login_browser" TEXT,
ADD COLUMN     "last_login_city" TEXT,
ADD COLUMN     "last_login_country" TEXT,
ADD COLUMN     "last_login_device" TEXT,
ADD COLUMN     "last_login_ip" TEXT,
ADD COLUMN     "last_login_latitude" DOUBLE PRECISION,
ADD COLUMN     "last_login_location" TEXT,
ADD COLUMN     "last_login_longitude" DOUBLE PRECISION,
ADD COLUMN     "last_login_os" TEXT,
ADD COLUMN     "last_login_postal_code" TEXT,
ADD COLUMN     "last_login_region" TEXT,
ADD COLUMN     "phone" TEXT,
ADD COLUMN     "profileImageUrl" TEXT,
ADD COLUMN     "role" TEXT NOT NULL;
