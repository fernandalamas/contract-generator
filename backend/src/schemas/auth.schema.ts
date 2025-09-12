import z from 'zod'

const signupSchema = z.object({
    name: z.string().min(1, 'Informe seu nome.'),
    email: z.email('Informe um e-mail válido.'),
    password: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres.'),
    passwordConfirm: z.string().min(6, 'A confirmação da senha deve ter pelo menos 6 caracteres.')
}).refine((data) => data.password === data.passwordConfirm, {
    message: 'As senhas não coincidem.',
    path: ['passwordConfirm'],
})

const signinSchema = z.object({
    email: z.email('Informe um e-mail válido.'),
    password: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres.')
})

export { signupSchema, signinSchema }