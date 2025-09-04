import { Router } from "express"

import { ContractsController } from "../controllers/contracts.controller"

const contractsRoutes = Router()
const contractsController = new ContractsController()

contractsRoutes.post("/new", contractsController.create)

export default contractsRoutes