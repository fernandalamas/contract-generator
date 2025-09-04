import { Request, Response, NextFunction } from "express"
import { contractsRepository } from "../repositories/contracts.repository"

class ContractsController {
    async create(req: Request, res: Response, next: NextFunction) {
        try {
            // Extract contract data from request body
            const { id, userId, contractType, parties } = req.body

            // Create new contract
            const newContract = {
                id,
                userId,
                contractType,
                parties
            }

            // Add contract to repository
            contractsRepository.add(newContract)

            console.log(newContract)

            return res.json({ message: "Contrato gerado com sucesso." })

        } catch (error) {
            next(error)
        }
    }
}

export { ContractsController }