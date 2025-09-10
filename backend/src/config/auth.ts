import { env } from "../env"

export const authConfig = {
    jwtSecret: env.JWT_SECRET,
    jwtExpiration: 1 * 60 * 60 * 24 // 1 day in seconds
}