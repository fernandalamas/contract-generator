import { Request, Response, NextFunction } from "express"

class UserController {
    async getContracts(req: Request, res: Response, next: NextFunction) {
        try {
            // Logic to retrieve user contracts would go here

            // For now, we will return a placeholder response
            if (!req.user) {
                return res.status(401).send("Usuário não autenticado.")
            }

            return res.json({ message: "Perfil carregado", user: req.user })

        } catch (error) {
            // Pass the error to the next middleware - but what is the next middleware ??
            next(error)
        }
    }
}

export { UserController }