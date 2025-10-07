-- AlterTable
ALTER TABLE "OwnershipTransferRequest" ADD COLUMN     "newOwnerDateOfBirth" TIMESTAMP(3),
ADD COLUMN     "newOwnerDriversLicense" TEXT,
ADD COLUMN     "newOwnerGender" TEXT,
ADD COLUMN     "newOwnerIdType" TEXT,
ADD COLUMN     "newOwnerNationality" TEXT,
ADD COLUMN     "newOwnerOccupation" TEXT,
ADD COLUMN     "newOwnerResidentialAddress" JSONB;
