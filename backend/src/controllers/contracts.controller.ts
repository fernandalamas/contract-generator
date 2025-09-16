import { Request, Response, NextFunction } from "express"
import { prisma } from "../lib/prisma"
import { AppError } from "../utils/app.error"

class ContractsController {
    async create(req: Request, res: Response, next: NextFunction) {
        try {
            const user = req.user

            if (!user) {
                throw new AppError("Usuário não autenticado.")
            }

            // Extract contract data from request body
            const {
                type,
                partyAName,
                partyACpfCnpj,
                partyAAddress,
                partyBName,
                partyBCpfCnpj,
                partyBAddress,
                amount,
                startDate,
                endDate
            } = req.body

            // Create new contract in the database
            const newContract = await prisma.contract.create({
                data: {
                    type,
                    partyAName,
                    partyACpfCnpj,
                    partyAAddress,
                    partyBName,
                    partyBCpfCnpj,
                    partyBAddress,
                    amount,
                    startDate: new Date(startDate),
                    endDate: new Date(endDate),
                    userId: user.id
                }
            })

            return res.status(201).json({
                message: "Contrato gerado com sucesso.",
                contract: newContract
            })

        } catch (error) {
            next(error)
        }
    }
}

export { ContractsController }