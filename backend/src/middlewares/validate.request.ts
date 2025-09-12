import { Request, Response, NextFunction } from 'express'
import { ZodObject, ZodError } from 'zod'

export const validateRequest =
    (schema: ZodObject<any>) =>
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                await schema.parseAsync(req.body)

                return next()

            } catch (error) {
                if (error instanceof ZodError) {
                    return res.status(400).send({
                        message: 'Validation error',
                        issues: error.issues,
                    })
                }
                return next(error)
            }
        }