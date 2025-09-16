/*
  Warnings:

  - The values [draft,completed] on the enum `ContractStatus` will be removed. If these variants are still used in the database, this will fail.
  - The values [venda] on the enum `ContractType` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "public"."ContractStatus_new" AS ENUM ('rascunho', 'concluído');
ALTER TABLE "public"."Contract" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "public"."Contract" ALTER COLUMN "status" TYPE "public"."ContractStatus_new" USING ("status"::text::"public"."ContractStatus_new");
ALTER TYPE "public"."ContractStatus" RENAME TO "ContractStatus_old";
ALTER TYPE "public"."ContractStatus_new" RENAME TO "ContractStatus";
DROP TYPE "public"."ContractStatus_old";
ALTER TABLE "public"."Contract" ALTER COLUMN "status" SET DEFAULT 'rascunho';
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "public"."ContractType_new" AS ENUM ('locaçao', 'compra_e_venda', 'prestaçao_de_serviços');
ALTER TABLE "public"."Contract" ALTER COLUMN "type" DROP DEFAULT;
ALTER TABLE "public"."Contract" ALTER COLUMN "type" TYPE "public"."ContractType_new" USING ("type"::text::"public"."ContractType_new");
ALTER TYPE "public"."ContractType" RENAME TO "ContractType_old";
ALTER TYPE "public"."ContractType_new" RENAME TO "ContractType";
DROP TYPE "public"."ContractType_old";
ALTER TABLE "public"."Contract" ALTER COLUMN "type" SET DEFAULT 'prestaçao_de_serviços';
COMMIT;

-- AlterTable
ALTER TABLE "public"."Contract" ALTER COLUMN "partyACpfCnpj" SET DATA TYPE TEXT,
ALTER COLUMN "partyBCpfCnpj" SET DATA TYPE TEXT,
ALTER COLUMN "status" SET DEFAULT 'rascunho';
