"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContractsController = void 0;
const contracts_repository_1 = require("../repositories/contracts.repository");
class ContractsController {
    async create(req, res, next) {
        try {
            // Extract contract data from request body
            const { id, userId, contractType, parties } = req.body;
            // Create new contract
            const newContract = {
                id,
                userId,
                contractType,
                parties
            };
            // Add contract to repository
            contracts_repository_1.contractsRepository.add(newContract);
            console.log(newContract);
            return res.json({ message: "Contrato gerado com sucesso." });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.ContractsController = ContractsController;
//# sourceMappingURL=contracts.controller.js.map