import { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"

import { UserType } from "../types/user.type"

function authMiddleware(req: Request, res: Response, next: NextFunction) {

    // Retrieve token from headers
    const token = req.headers.authorization?.split(" ")[1]

    if (!token) {
        return res.status(401).send("Acesso negado.")
    }

    try {
        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string)
        req.user = decoded

        next()

    } catch (error) {
        return res.status(403).send("Token inválido.")
    }

}

export { authMiddleware }