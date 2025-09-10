import { Request, Response, NextFunction } from "express"

class ContractsController {
    async create(req: Request, res: Response, next: NextFunction) {
        try {
            // Extract contract data from request body
            const {
                id,
                type,
                partyAName,
                partyACpfCnpj,
                partyAAddress,
                partyBName,
                partyBCpfCnpj,
                partyBAddress,
                amount,
                startDate,
                endDate,
                status,
                userId
            } = req.body

            // Create new contract
            const newContract = {
                id,

            }

            // Add contract to repository


            console.log(newContract)

            return res.json({ message: "Contrato gerado com sucesso." })

        } catch (error) {
            next(error)
        }
    }
}

export { ContractsController }