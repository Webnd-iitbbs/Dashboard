-- CreateEnum
CREATE TYPE "Domain" AS ENUM ('DEV', 'DESIGN');

-- AlterTable
ALTER TABLE "User" ADD COLUMN "domain" "Domain",
ADD COLUMN "passwordChangedAt" TIMESTAMP(3);
