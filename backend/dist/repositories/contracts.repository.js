"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.contractsRepository = void 0;
class ContractsRepository {
    constructor() {
        // Array na memória, é private pois somente a classe pode acessar
        this.contracts = [];
    }
    // Gera index com contratos
    getAll() {
        return this.contracts;
    }
    // Adiciona novo contrato
    add(contract) {
        this.contracts.push(contract);
    }
}
exports.contractsRepository = new ContractsRepository();
//# sourceMappingURL=contracts.repository.js.map