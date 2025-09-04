import { Request, Response } from "express"
import z from "zod"
import { hash, compare } from "bcrypt"
import jwt from "jsonwebtoken"

import { UserType } from "../types/user.type"

// In memory user database
const users: UserType[] = []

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

        try {
            // Validate data
            const { name, email, password } = signupSchema.parse(req.body)

            /// Hash password
            const hashedPassword = await hash(password, 8)

            // Send data to database
            users.push({ name, email, password: hashedPassword })

            // Send response
            res.status(201).send('Usuário cadastrado com sucesso.')

        } catch (error) {
            // Validation errors
            if (error instanceof z.ZodError) {
                return res.status(400).json({ errors: error })
            }

            // Other errors
            res.status(500).send('Erro no servidor.')
        }
    }

    async signin(req: Request, res: Response) {
        // Criteria to validate input
        const signinSchema = z.object({
            email: z.email('Informe um e-mail válido.'),
            password: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres.')
        })

        try {
            // Validate data
            const { email, password } = signinSchema.parse(req.body)

            // Check if user exists
            const user = users.find((user) => user.email === email)
            if (!user) {
                return res.status(401).send('E-mail não encontrado.')
            }

            // Check is password is valid
            const isPasswordValid = await compare(password, user.password)
            if (!isPasswordValid) {
                return res.status(401).send('Senha incorreta.')
            }

            // Generate JWT token
            const token = jwt.sign(
                { email: user.email },
                process.env.JWT_SECRET as string,
            )

            // Send response
            res.status(200).json({
                message: 'Usuário autenticado com sucesso.',
                token
            })

        } catch (error) {
            // Validation errors
            if (error instanceof z.ZodError) {
                return res.status(400).json({ errors: error })
            }

            // Other errors
            res.status(500).send('Internal Server Error 22')
        }
    }
}

export { AuthController }