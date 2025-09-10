import z from "zod";

const envSchema = z.object({
    DATABASE_URL: z.url(),
    JWT_SECRET: z.string().min(32).max(64),
})
export const env = envSchema.parse(process.env);