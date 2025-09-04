import { Router } from "express"

import { UserController } from "../controllers/user.controller"

import { authMiddleware } from "../middlewares/auth.middleware"

const userRoutes = Router()
const userController = new UserController()

userRoutes.get('/contracts', authMiddleware, userController.getContracts)

export default userRoutes