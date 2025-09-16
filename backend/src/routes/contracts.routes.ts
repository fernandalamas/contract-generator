import { Router } from "express"

import { ContractsController } from "../controllers/contracts.controller"

import { authMiddleware } from "../middlewares/auth.middleware"

import { validateRequest } from '../middlewares/validate.request'
import { contractSchema } from "../schemas/contract.schema"

const contractsRoutes = Router()
const contractsController = new ContractsController()

contractsRoutes.post("/new", authMiddleware, validateRequest(contractSchema), contractsController.create)

export default contractsRoutes