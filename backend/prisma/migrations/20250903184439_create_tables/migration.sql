-- CreateEnum
CREATE TYPE "public"."ContractType" AS ENUM ('locaçao', 'venda', 'prestaçao_de_serviços');

-- CreateEnum
CREATE TYPE "public"."ContractStatus" AS ENUM ('draft', 'completed');

-- CreateTable
CREATE TABLE "public"."User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "password" TEXT NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Contract" (
    "id" TEXT NOT NULL,
    "type" "public"."ContractType" NOT NULL DEFAULT 'prestaçao_de_serviços',
    "partyAName" TEXT NOT NULL,
    "partyACpfCnpj" INTEGER NOT NULL,
    "partyAAddress" TEXT NOT NULL,
    "partyBName" TEXT NOT NULL,
    "partyBCpfCnpj" INTEGER NOT NULL,
    "partyBAddress" TEXT NOT NULL,
    "amount" DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    "status" "public"."ContractStatus" NOT NULL DEFAULT 'draft',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "Contract_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "public"."User"("email");

-- AddForeignKey
ALTER TABLE "public"."Contract" ADD CONSTRAINT "Contract_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
