import { Request, Response } from "express"
import { prisma } from "../database/prisma"
import { AppError } from "../utils/app.error"
import { authConfig } from "../config/auth"
import z from "zod"
import { hash, compare } from "bcrypt"
import jwt from "jsonwebtoken"

class AuthController {
    async signup(req: Request, res: Response) {
        const signupSchema = z.object({
            name: z.string().min(1, 'Informe seu nome.'),
            email: z.email('Informe um e-mail válido.'),
            password: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres.'),
            passwordConfirm: z.string().min(6, 'A confirmação da senha deve ter pelo menos 6 caracteres.')
        }).refine((data) => data.password === data.passwordConfirm, {
            message: 'As senhas não coincidem.',
            path: ['passwordConfirm']
        })

        // Validate data
        const { name, email, password } = signupSchema.parse(req.body)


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
        // Criteria to validate input
        const signinSchema = z.object({
            email: z.email('Informe um e-mail válido.'),
            password: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres.')
        })

        // Validate data
        const { email, password } = signinSchema.parse(req.body)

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