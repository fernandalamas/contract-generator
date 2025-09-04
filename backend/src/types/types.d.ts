import { UserType } from "./user.type"
import jwt from "jsonwebtoken"

declare global {
    namespace Express {
        interface Request {
            user?: UserType | string | jwt.JwtPayload
        }
    }
}