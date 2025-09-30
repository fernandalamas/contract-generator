/*
  Warnings:

  - The values [compra_e_venda,prestaçao_de_serviços] on the enum `ContractType` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `status` on the `Contract` table. All the data in the column will be lost.
  - Added the required column `contractText` to the `Contract` table without a default value. This is not possible if the table is not empty.
  - Added the required column `paymentTerms` to the `Contract` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "public"."ContractType_new" AS ENUM ('locaçao', 'compra_venda', 'prestaçao_serviços');
ALTER TABLE "public"."Contract" ALTER COLUMN "type" DROP DEFAULT;
ALTER TABLE "public"."Contract" ALTER COLUMN "type" TYPE "public"."ContractType_new" USING ("type"::text::"public"."ContractType_new");
ALTER TYPE "public"."ContractType" RENAME TO "ContractType_old";
ALTER TYPE "public"."ContractType_new" RENAME TO "ContractType";
DROP TYPE "public"."ContractType_old";
COMMIT;

-- AlterTable
ALTER TABLE "public"."Contract" DROP COLUMN "status",
ADD COLUMN     "contractText" TEXT NOT NULL,
ADD COLUMN     "itemDescription" TEXT,
ADD COLUMN     "paymentTerms" TEXT NOT NULL,
ADD COLUMN     "propertyAddress" TEXT,
ALTER COLUMN "type" DROP DEFAULT,
ALTER COLUMN "endDate" DROP NOT NULL;

-- DropEnum
DROP TYPE "public"."ContractStatus";
