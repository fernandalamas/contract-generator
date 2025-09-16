import z from 'zod'

// Enums for contract types and statuses
export const ContractTypeEnum = z.enum(["locaçao", "compra_e_venda", "prestaçao_de_serviços"])
export const ContractStatusEnum = z.enum(["rascunho", "concluído"])

const contractSchema = z.object({
    type: ContractTypeEnum.default("prestaçao_de_serviços"),

    partyAName: z.string().min(1, 'O nome da Parte A é obrigatório.'),
    partyACpfCnpj: z.string().regex(/^\d{11}|\d{14}$/, "CPF ou CNPJ inválido"),
    partyAAddress: z.string().min(1, 'O endereço da Parte A é obrigatório.'),

    partyBName: z.string().min(1, 'O nome da Parte B é obrigatório.'),
    partyBCpfCnpj: z.string().regex(/^\d{11}|\d{14}$/, "CPF ou CNPJ inválido"),
    partyBAddress: z.string().min(1, 'O endereço da Parte B é obrigatório.'),

    amount: z.coerce.number().nonnegative().default(0),
    startDate: z.coerce.date('A data de início é obrigatória.'),
    endDate: z.coerce.date('A data de término é obrigatória.'),
})

export { contractSchema }