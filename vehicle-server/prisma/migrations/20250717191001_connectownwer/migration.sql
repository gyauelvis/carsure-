-- AlterTable
ALTER TABLE "DVLAInspection" ADD COLUMN     "owner_id" UUID;

-- AddForeignKey
ALTER TABLE "DVLAInspection" ADD CONSTRAINT "DVLAInspection_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "VehicleOwner"("id") ON DELETE SET NULL ON UPDATE CASCADE;
