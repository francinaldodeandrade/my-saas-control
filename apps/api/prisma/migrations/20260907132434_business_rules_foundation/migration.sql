/*
  Warnings:

  - Added the required column `warehouseType` to the `warehouses` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "BusinessModel" AS ENUM ('COMMERCE', 'INDUSTRY', 'DISTRIBUTION', 'HYBRID');

-- CreateEnum
CREATE TYPE "ProductType" AS ENUM ('RAW_MATERIAL', 'FINISHED_PRODUCT', 'SERVICE');

-- CreateEnum
CREATE TYPE "WarehouseType" AS ENUM ('RAW_MATERIAL', 'FINISHED_PRODUCT', 'SALES', 'EXPEDITION');

-- AlterTable
ALTER TABLE "products" ADD COLUMN     "productType" "ProductType" NOT NULL DEFAULT 'FINISHED_PRODUCT';

-- AlterTable
ALTER TABLE "stock_movements" ADD COLUMN     "referenceId" TEXT,
ADD COLUMN     "referenceType" TEXT;

-- AlterTable
ALTER TABLE "tenants" ADD COLUMN     "businessModel" "BusinessModel" NOT NULL DEFAULT 'COMMERCE';

-- AlterTable
ALTER TABLE "warehouses" ADD COLUMN     "warehouseType" "WarehouseType" NOT NULL;

-- CreateTable
CREATE TABLE "tenant_settings" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "stockOriginOnlyPurchase" BOOLEAN NOT NULL DEFAULT true,
    "allowSalesWarehouse" BOOLEAN NOT NULL DEFAULT true,
    "allowFinalCustomerSale" BOOLEAN NOT NULL DEFAULT true,
    "allowRawMaterialPurchase" BOOLEAN NOT NULL DEFAULT false,
    "allowFinishedProductPurchase" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tenant_settings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "tenant_settings_tenantId_key" ON "tenant_settings"("tenantId");

-- AddForeignKey
ALTER TABLE "tenant_settings" ADD CONSTRAINT "tenant_settings_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "tenants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
