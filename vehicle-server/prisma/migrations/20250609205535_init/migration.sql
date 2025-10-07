-- CreateTable
CREATE TABLE "waitlist" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "name" TEXT NOT NULL DEFAULT '',
    "email" TEXT NOT NULL DEFAULT '',
    "advice" TEXT DEFAULT '',

    CONSTRAINT "waitlist_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Vehicle" (
    "vin" TEXT NOT NULL,
    "make" TEXT NOT NULL,
    "model" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "color" TEXT NOT NULL,
    "engine_type" TEXT NOT NULL,
    "fuel_type" TEXT NOT NULL,
    "trim" TEXT,
    "body_class" TEXT NOT NULL,
    "engine_cylinders" TEXT,
    "engine_hp" TEXT,
    "displacement_l" TEXT,
    "transmission_style" TEXT,
    "transmission_speeds" TEXT,
    "airbag_loc" TEXT,
    "plant_country" TEXT,
    "registration_number" TEXT,
    "registration_date" TIMESTAMP(3),
    "status" TEXT,
    "owner_id" UUID,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Vehicle_pkey" PRIMARY KEY ("vin")
);

-- CreateTable
CREATE TABLE "VehicleOwner" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "national_id" TEXT,
    "phone" TEXT,
    "email" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "VehicleOwner_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OwnershipHistory" (
    "id" UUID NOT NULL,
    "owner_id" UUID NOT NULL,
    "vehicle_vin" TEXT NOT NULL,
    "ownership_start_date" TIMESTAMP(3) NOT NULL,
    "ownership_end_date" TIMESTAMP(3),

    CONSTRAINT "OwnershipHistory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ImportRecord" (
    "id" UUID NOT NULL,
    "vehicle_vin" TEXT NOT NULL,
    "importer_name" TEXT NOT NULL,
    "importer_contact" TEXT NOT NULL,
    "import_port" TEXT NOT NULL,
    "odometerReading" INTEGER NOT NULL,
    "imageUrl" TEXT[],
    "import_date" TIMESTAMP(3) NOT NULL,
    "officer_id" UUID,
    "clearance_status" TEXT NOT NULL,
    "remarks" TEXT,

    CONSTRAINT "ImportRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CustomsOfficer" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "badge_number" TEXT NOT NULL,
    "email" TEXT,

    CONSTRAINT "CustomsOfficer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DVLAInspection" (
    "id" UUID NOT NULL,
    "vin" TEXT NOT NULL,
    "inspection_date" TIMESTAMP(3) NOT NULL,
    "odometer_reading_km" INTEGER NOT NULL,
    "body_condition" TEXT,
    "tyres_condition" TEXT,
    "lights_functioning" BOOLEAN,
    "horn_working" BOOLEAN,
    "brakes_check" BOOLEAN,
    "emission_result" TEXT,
    "modifications" TEXT,
    "inspector_id" UUID,
    "inspection_status" TEXT,
    "inspection_notes" TEXT,
    "inspection_location" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DVLAInspection_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DVLAInspector" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "employee_id" TEXT NOT NULL,
    "email" TEXT,

    CONSTRAINT "DVLAInspector_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "idx_waitlist_email" ON "waitlist"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Vehicle_vin_key" ON "Vehicle"("vin");

-- CreateIndex
CREATE UNIQUE INDEX "Vehicle_registration_number_key" ON "Vehicle"("registration_number");

-- CreateIndex
CREATE UNIQUE INDEX "VehicleOwner_id_key" ON "VehicleOwner"("id");

-- CreateIndex
CREATE UNIQUE INDEX "OwnershipHistory_id_key" ON "OwnershipHistory"("id");

-- CreateIndex
CREATE UNIQUE INDEX "OwnershipHistory_owner_id_key" ON "OwnershipHistory"("owner_id");

-- CreateIndex
CREATE UNIQUE INDEX "OwnershipHistory_vehicle_vin_key" ON "OwnershipHistory"("vehicle_vin");

-- CreateIndex
CREATE UNIQUE INDEX "ImportRecord_id_key" ON "ImportRecord"("id");

-- CreateIndex
CREATE UNIQUE INDEX "ImportRecord_vehicle_vin_key" ON "ImportRecord"("vehicle_vin");

-- CreateIndex
CREATE UNIQUE INDEX "CustomsOfficer_id_key" ON "CustomsOfficer"("id");

-- CreateIndex
CREATE UNIQUE INDEX "DVLAInspector_id_key" ON "DVLAInspector"("id");

-- AddForeignKey
ALTER TABLE "Vehicle" ADD CONSTRAINT "Vehicle_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "VehicleOwner"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OwnershipHistory" ADD CONSTRAINT "OwnershipHistory_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "VehicleOwner"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OwnershipHistory" ADD CONSTRAINT "OwnershipHistory_vehicle_vin_fkey" FOREIGN KEY ("vehicle_vin") REFERENCES "Vehicle"("vin") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ImportRecord" ADD CONSTRAINT "ImportRecord_officer_id_fkey" FOREIGN KEY ("officer_id") REFERENCES "CustomsOfficer"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DVLAInspection" ADD CONSTRAINT "DVLAInspection_inspector_id_fkey" FOREIGN KEY ("inspector_id") REFERENCES "DVLAInspector"("id") ON DELETE SET NULL ON UPDATE CASCADE;
