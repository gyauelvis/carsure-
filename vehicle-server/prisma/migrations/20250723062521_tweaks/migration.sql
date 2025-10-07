-- DropIndex
DROP INDEX "OwnershipHistory_vehicle_vin_key";

-- CreateIndex
CREATE INDEX "DVLAInspection_vin_idx" ON "DVLAInspection"("vin");

-- CreateIndex
CREATE INDEX "DVLAInspection_inspection_date_idx" ON "DVLAInspection"("inspection_date");

-- CreateIndex
CREATE INDEX "DVLAInspection_inspection_status_idx" ON "DVLAInspection"("inspection_status");

-- CreateIndex
CREATE INDEX "ImportRecord_import_date_idx" ON "ImportRecord"("import_date");

-- CreateIndex
CREATE INDEX "ImportRecord_clearance_status_idx" ON "ImportRecord"("clearance_status");

-- CreateIndex
CREATE INDEX "OwnershipHistory_owner_id_idx" ON "OwnershipHistory"("owner_id");

-- CreateIndex
CREATE INDEX "OwnershipHistory_vehicle_vin_idx" ON "OwnershipHistory"("vehicle_vin");

-- CreateIndex
CREATE INDEX "OwnershipHistory_ownership_start_date_idx" ON "OwnershipHistory"("ownership_start_date");

-- CreateIndex
CREATE INDEX "Vehicle_license_plate_idx" ON "Vehicle"("license_plate");

-- CreateIndex
CREATE INDEX "Vehicle_owner_id_idx" ON "Vehicle"("owner_id");

-- CreateIndex
CREATE INDEX "Vehicle_status_idx" ON "Vehicle"("status");

-- CreateIndex
CREATE INDEX "VehicleOwner_national_id_idx" ON "VehicleOwner"("national_id");

-- CreateIndex
CREATE INDEX "VehicleOwner_phone_idx" ON "VehicleOwner"("phone");

-- CreateIndex
CREATE INDEX "VehicleOwner_email_idx" ON "VehicleOwner"("email");
