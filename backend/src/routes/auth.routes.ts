import { Router } from 'express'

import { AuthController } from '../controllers/auth.controller'

// Route to create user and route to login 

const authRoutes = Router()
const authController = new AuthController()

authRoutes.post('/signup', authController.signup)

authRoutes.post('/signin', authController.signin)

export default authRoutes