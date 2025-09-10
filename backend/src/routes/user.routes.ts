import { Router } from "express"

import { UserController } from "../controllers/user.controller"

import { authMiddleware } from "../middlewares/auth.middleware"

const userRoutes = Router()
const userController = new UserController()

// Apply authentication middleware to all routes defined below
userRoutes.use(authMiddleware)

userRoutes.get('/contracts', userController.getContracts)

export default userRoutes