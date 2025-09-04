import { Request, Response, NextFunction } from 'express'
import { AppError } from '../utils/app.error'
import { ZodError } from 'zod'

export function errorHandler(error: any, req: Request, res: Response, next: NextFunction) {
    if (error instanceof AppError) {
        return res.status(error.statusCode).json({ message: error.message })
    }

    if (error instanceof ZodError) {
        return res.status(400).json({
            message: "Validation error",
            issues: error.issues,
        })
    }

    return res.status(500).json({ message: error.message })
}

/*
 * Error handling middleware for Express
 * This middleware catches errors thrown in the application and formats them
 * before sending a response to the client.
 */