import { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"
import { AppError } from "../utils/app.error"
import { authConfig } from "../config/auth"

function authMiddleware(req: Request, res: Response, next: NextFunction) {

    // Retrieve token from headers
    const token = req.headers.authorization?.split(" ")[1]

    if (!token) {
        throw new AppError("Token não fornecido.", 401)
    }

    try {
        // Verify token
        const decoded = jwt.verify(token, authConfig.jwtSecret)
        req.user = decoded

        next()

    } catch (error) {
        throw new AppError("Token inválido.", 401)
    }

}

export { authMiddleware }