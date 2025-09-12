import { Request, Response } from "express"
import { prisma } from "../database/prisma"
import { AppError } from "../utils/app.error"
import { authConfig } from "../config/auth"
import { hash, compare } from "bcrypt"
import jwt from "jsonwebtoken"

class AuthController {
    async signup(req: Request, res: Response) {
        console.log(req.body) // <--- Adicione isso
        // Get data
        const { name, email, password } = req.body

        // Check if user already exists
        const userExists = await prisma.user.findUnique({
            where: { email }
        })
        if (userExists) {
            throw new AppError('E-mail já cadastrado.', 400)
        }

        /// Hash password
        const hashedPassword = await hash(password, 8)


        // Send data to database
        const user = await prisma.user.create({
            data: { name, email, password: hashedPassword }
        })

        // Send response
        return res.status(201).send('Usuário cadastrado com sucesso.')

    }

    async signin(req: Request, res: Response) {
        // Get data
        const { email, password } = req.body

        // Get user from database
        const user = await prisma.user.findUnique({
            where: { email }
        })

        // Check if user exists
        if (!user) {
            throw new AppError('E-mail ou senha inválidos.', 401)
        }

        // Check is password is valid
        const isPasswordValid = await compare(password, user.password)
        if (!isPasswordValid) {
            throw new AppError('E-mail ou senha inválidos.', 401)
        }

        const { jwtSecret, jwtExpiration } = authConfig

        // Generate JWT token
        const token = jwt.sign(
            { sub: user.id },
            jwtSecret,
            { expiresIn: jwtExpiration }
        )

        // Send response
        res.status(200).json({
            message: 'Usuário autenticado com sucesso.',
            token
        })

    }
}

export { AuthController }