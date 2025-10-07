-- DropForeignKey
ALTER TABLE "TheftReport" DROP CONSTRAINT "TheftReport_vehicleID_vehiclelicensePlate_fkey";

-- AddForeignKey
ALTER TABLE "TheftReport" ADD CONSTRAINT "TheftReport_vehicleID_fkey" FOREIGN KEY ("vehicleID") REFERENCES "Vehicle"("vin") ON DELETE SET NULL ON UPDATE CASCADE;
