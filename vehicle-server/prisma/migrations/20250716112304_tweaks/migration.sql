/*
  Warnings:

  - Added the required column `date_of_birth` to the `VehicleOwner` table without a default value. This is not possible if the table is not empty.
  - Added the required column `gender` to the `VehicleOwner` table without a default value. This is not possible if the table is not empty.
  - Added the required column `id_type` to the `VehicleOwner` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nationality` to the `VehicleOwner` table without a default value. This is not possible if the table is not empty.
  - Added the required column `residential_address` to the `VehicleOwner` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `VehicleOwner` table without a default value. This is not possible if the table is not empty.
  - Made the column `national_id` on table `VehicleOwner` required. This step will fail if there are existing NULL values in that column.
  - Made the column `phone` on table `VehicleOwner` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "VehicleOwner" ADD COLUMN     "date_of_birth" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "drivers_license" TEXT,
ADD COLUMN     "gender" TEXT NOT NULL,
ADD COLUMN     "id_type" TEXT NOT NULL,
ADD COLUMN     "nationality" TEXT NOT NULL,
ADD COLUMN     "occupation" TEXT,
ADD COLUMN     "residential_address" JSONB NOT NULL,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL,
ALTER COLUMN "national_id" SET NOT NULL,
ALTER COLUMN "phone" SET NOT NULL;
