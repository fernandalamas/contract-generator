import z from 'zod'

const baseContractSchema = z.object({
    partyAName: z.string().min(1, 'O nome da Parte A é obrigatório.'),
    partyACpfCnpj: z.string().regex(/^\d{11}|\d{14}$/, "CPF ou CNPJ inválido"),
    partyAAddress: z.string().min(1, 'O endereço da Parte A é obrigatório.'),

    partyBName: z.string().min(1, 'O nome da Parte B é obrigatório.'),
    partyBCpfCnpj: z.string().regex(/^\d{11}|\d{14}$/, "CPF ou CNPJ inválido"),
    partyBAddress: z.string().min(1, 'O endereço da Parte B é obrigatório.'),

    amount: z.coerce.number().nonnegative().default(0),
    paymentTerms: z.string().min(1, 'Os termos de pagamento são obrigatórios.'),
})

const prestacaoServicosSchema = baseContractSchema.extend({
    type: z.literal("prestaçao_serviços"),
    itemDescription: z.string().min(1, 'A descrição do serviço é obrigatória para prestação de serviços.'),
    startDate: z.coerce.date('A data de início é obrigatória.'),
    endDate: z.coerce.date('A data de término é obrigatória.'),
}).refine((data) => data.endDate > data.startDate, {
    message: "A data de término deve ser posterior à data de início.",
})

const locacaoSchema = baseContractSchema.extend({
    type: z.literal("locaçao"),
    propertyAddress: z.string().min(1, 'O endereço do imóvel é obrigatório para locação.'),
    startDate: z.coerce.date('A data de início é obrigatória.'),
    endDate: z.coerce.date('A data de término é obrigatória.'),
}).refine((data) => data.endDate > data.startDate, {
    message: "A data de término deve ser posterior à data de início.",
})

const compraVendaSchema = baseContractSchema.extend({
    type: z.literal("compra_venda"),
    itemDescription: z.string().min(1, 'A descrição do item é obrigatória para compra e venda.'),
    startDate: z.coerce.date('A data da venda é obrigatória.'),
})

const contractSchema = z.discriminatedUnion("type", [
    prestacaoServicosSchema,
    locacaoSchema,
    compraVendaSchema
])

export { contractSchema }