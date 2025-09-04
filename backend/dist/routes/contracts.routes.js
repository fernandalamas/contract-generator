"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const contracts_controller_1 = require("../controllers/contracts.controller");
const contractsRoutes = (0, express_1.Router)();
const contractsController = new contracts_controller_1.ContractsController();
contractsRoutes.post("/new", contractsController.create);
exports.default = contractsRoutes;
//# sourceMappingURL=contracts.routes.js.map