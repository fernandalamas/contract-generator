interface Contract {
    id: number;
    userId: number;
    contractType: "locação" | "venda" | "prestação de serviços";
    parties: {
        partyA: {
            name: string;
            cpfCnpj: number;
            address: string;
        };
        partyB: {
            name: string;
            cpfCnpj: number;
            address: string;
        };
    };
}
declare class ContractsRepository {
    private contracts;
    getAll(): Contract[];
    add(contract: Contract): void;
}
export declare const contractsRepository: ContractsRepository;
export {};
//# sourceMappingURL=contracts.repository.d.ts.map