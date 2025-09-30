import { Request, Response, NextFunction } from "express"
import { prisma } from "../lib/prisma"
import { AppError } from "../utils/app.error"
import { openai } from "../lib/openai"

class ContractsController {
    async create(req: Request, res: Response, next: NextFunction) {
        try {
            // Get authenticated user from request
            const user = req.user

            if (!user) {
                throw new AppError("Usuário não autenticado.")
            }

            // Extract contract data from request body
            const {
                partyAName,
                partyACpfCnpj,
                partyAAddress,
                partyBName,
                partyBCpfCnpj,
                partyBAddress,
                amount,
                paymentTerms,
                type,
                itemDescription,
                propertyAddress,
                startDate,
                endDate
            } = req.body

            // Prompt template for contract generation
            const promptTemplate = `
            You are a legal contract generator. Generate a legal contract in Portuguese based on the following details:

            Party A:
            Name: ${req.body.partyAName}
            CPF/CNPJ: ${req.body.partyACpfCnpj}
            Address: ${req.body.partyAAddress}

            Party B:
            Name: ${req.body.partyBName}
            CPF/CNPJ: ${req.body.partyBCpfCnpj}
            Address: ${req.body.partyBAddress}

            Contract Type: ${req.body.type}

            Contract Details:
            Amount: R$${req.body.amount.toFixed(2)}
            Payment Terms: ${req.body.paymentTerms}

            ${req.body.type === 'prestaçao_serviços' ? `Service Description: ${req.body.itemDescription}
            Service Start Date: ${new Date(req.body.startDate).toLocaleDateString('pt-BR')}
            Service End Date: ${new Date(req.body.endDate).toLocaleDateString('pt-BR')}` : ''}

            ${req.body.type === 'locaçao' ? `Property Address: ${req.body.propertyAddress}
            Lease Start Date: ${new Date(req.body.startDate).toLocaleDateString('pt-BR')}
            Lease End Date: ${new Date(req.body.endDate).toLocaleDateString('pt-BR')}` : ''}

            ${req.body.type === 'compra_venda' ? `Item Description: ${req.body.itemDescription}
            Sale Date: ${new Date(req.body.startDate).toLocaleDateString('pt-BR')}` : ''}

            Rules:
            1. Please ensure the contract is clear, concise, and legally binding.
            2. Use formal legal language appropriate for contracts in Brazil.
            3. Structure the contract with appropriate sections, clauses, and signatures for both parties.
            4. Do not add any made up information that is not provided in the details above.
            5. Do not include any explanations or additional text outside of the contract.
            `

            // Generate contract text using OpenAI
            const aiResponse = await openai.chat.completions.create({
                model: "gpt-4o",
                messages: [
                    { role: "system", content: "Você é um gerador de contratos jurídicos." },
                    { role: "user", content: promptTemplate }
                ],
                temperature: 0.2
            })

            const contractText = aiResponse.choices[0]?.message?.content?.trim()

            if (!contractText) {
                throw new AppError("Failed to generate contract text.", 500)
            }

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
                    paymentTerms,
                    itemDescription: itemDescription || null,
                    propertyAddress: propertyAddress || null,
                    startDate: new Date(startDate),
                    endDate: new Date(endDate),
                    userId: user.id,
                    contractText
                }
            })

            return res.status(201).json({
                message: "Contrato gerado com sucesso.",
                contract: newContract,
            })

        } catch (error) {
            next(error)
        }
    }
}

export { ContractsController }