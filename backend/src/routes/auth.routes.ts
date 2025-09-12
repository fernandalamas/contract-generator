import { Router } from 'express'

import { AuthController } from '../controllers/auth.controller'

import { validateRequest } from '../middlewares/validate.request'
import { signupSchema, signinSchema } from '../schemas/auth.schema'

// Route to create user and route to login 

const authRoutes = Router()
const authController = new AuthController()

authRoutes.post('/signup', validateRequest(signupSchema), authController.signup)

authRoutes.post('/signin', validateRequest(signinSchema), authController.signin)

export default authRoutes