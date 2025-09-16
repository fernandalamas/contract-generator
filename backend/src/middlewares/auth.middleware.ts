import { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"
import { AppError } from "../utils/app.error"
import { authConfig } from "../config/auth"
import { prisma } from "../lib/prisma"

async function authMiddleware(req: Request, res: Response, next: NextFunction) {

    // Retrieve token from headers
    const token = req.headers.authorization?.split(" ")[1]

    if (!token) {
        throw new AppError("Token não fornecido.", 401)
    }

    try {
        // Get token payload
        const decoded = jwt.verify(token, authConfig.jwtSecret)

        // Make sure decoded is an object and has an id property
        if (typeof decoded !== "object" || !("id" in decoded)) {
            return next(new AppError("Token inválido.", 401))
        }

        // Type assertion to extract userId as string
        const userId = (decoded as { id: string }).id

        // Fetch user from database
        const user = await prisma.user.findUnique({
            where: { id: userId }
        })

        if (!user) {
            return next(new AppError("Usuário não encontrado.", 404))
        }

        // Attach user to request object so it can be accessed in other middlewares or controllers
        req.user = user


        next()

    } catch (error) {
        throw new AppError("Token inválido.", 401)
    }

}

export { authMiddleware }