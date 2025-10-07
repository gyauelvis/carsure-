-- CreateEnum
CREATE TYPE "ServiceCategory" AS ENUM ('Routine', 'Repair', 'Emergency', 'Upgrade');

-- CreateTable
CREATE TABLE "ServiceType" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "ServiceType_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Part" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Part_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ChecklistItem" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "ChecklistItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DiagnosticCode" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "description" TEXT NOT NULL,

    CONSTRAINT "DiagnosticCode_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ServiceTypeOnServiceRecord" (
    "id" TEXT NOT NULL,
    "serviceRecordId" TEXT NOT NULL,
    "serviceTypeId" TEXT NOT NULL,

    CONSTRAINT "ServiceTypeOnServiceRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PartOnServiceRecord" (
    "id" TEXT NOT NULL,
    "partId" TEXT NOT NULL,
    "serviceRecordId" TEXT NOT NULL,

    CONSTRAINT "PartOnServiceRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ChecklistItemOnServiceRecord" (
    "id" TEXT NOT NULL,
    "checklistItemId" TEXT NOT NULL,
    "serviceRecordId" TEXT NOT NULL,

    CONSTRAINT "ChecklistItemOnServiceRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DiagnosticCodeOnServiceRecord" (
    "id" TEXT NOT NULL,
    "diagnosticCodeId" TEXT NOT NULL,
    "serviceRecordId" TEXT NOT NULL,

    CONSTRAINT "DiagnosticCodeOnServiceRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ServiceRecord" (
    "id" TEXT NOT NULL,
    "vin" TEXT NOT NULL,
    "dateOfService" TIMESTAMP(3) NOT NULL,
    "category" "ServiceCategory",
    "odometerReadings" TEXT NOT NULL,
    "mechanicName" TEXT NOT NULL,
    "imageURL" TEXT[],
    "remarks" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ServiceRecord_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ServiceType_name_key" ON "ServiceType"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Part_name_key" ON "Part"("name");

-- CreateIndex
CREATE UNIQUE INDEX "ChecklistItem_name_key" ON "ChecklistItem"("name");

-- CreateIndex
CREATE UNIQUE INDEX "DiagnosticCode_code_key" ON "DiagnosticCode"("code");

-- AddForeignKey
ALTER TABLE "ServiceTypeOnServiceRecord" ADD CONSTRAINT "ServiceTypeOnServiceRecord_serviceRecordId_fkey" FOREIGN KEY ("serviceRecordId") REFERENCES "ServiceRecord"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ServiceTypeOnServiceRecord" ADD CONSTRAINT "ServiceTypeOnServiceRecord_serviceTypeId_fkey" FOREIGN KEY ("serviceTypeId") REFERENCES "ServiceType"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PartOnServiceRecord" ADD CONSTRAINT "PartOnServiceRecord_partId_fkey" FOREIGN KEY ("partId") REFERENCES "Part"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PartOnServiceRecord" ADD CONSTRAINT "PartOnServiceRecord_serviceRecordId_fkey" FOREIGN KEY ("serviceRecordId") REFERENCES "ServiceRecord"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ChecklistItemOnServiceRecord" ADD CONSTRAINT "ChecklistItemOnServiceRecord_checklistItemId_fkey" FOREIGN KEY ("checklistItemId") REFERENCES "ChecklistItem"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ChecklistItemOnServiceRecord" ADD CONSTRAINT "ChecklistItemOnServiceRecord_serviceRecordId_fkey" FOREIGN KEY ("serviceRecordId") REFERENCES "ServiceRecord"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DiagnosticCodeOnServiceRecord" ADD CONSTRAINT "DiagnosticCodeOnServiceRecord_diagnosticCodeId_fkey" FOREIGN KEY ("diagnosticCodeId") REFERENCES "DiagnosticCode"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DiagnosticCodeOnServiceRecord" ADD CONSTRAINT "DiagnosticCodeOnServiceRecord_serviceRecordId_fkey" FOREIGN KEY ("serviceRecordId") REFERENCES "ServiceRecord"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
