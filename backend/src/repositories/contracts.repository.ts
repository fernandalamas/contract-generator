// Tipagem
interface Contract {
    id: number
    userId: number
    contractType: "locação" | "venda" | "prestação de serviços"
    parties: {
        partyA: {
            name: string
            cpfCnpj: number
            address: string
        }
        partyB: {
            name: string
            cpfCnpj: number
            address: string
        }
    }
}

class ContractsRepository {
    // Array na memória, é private pois somente a classe pode acessar
    private contracts: Contract[] = []

    // Gera index com contratos
    getAll() {
        return this.contracts
    }

    // Adiciona novo contrato
    add(contract: Contract) {
        this.contracts.push(contract)
    }
}

export const contractsRepository = new ContractsRepository()