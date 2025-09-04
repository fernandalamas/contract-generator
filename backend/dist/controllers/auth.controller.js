"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const zod_1 = __importDefault(require("zod"));
const bcrypt_1 = require("bcrypt");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
// In memory user database
const users = [];
class AuthController {
    async signup(req, res) {
        const signupSchema = zod_1.default.object({
            name: zod_1.default.string().min(1, 'Informe seu nome.'),
            email: zod_1.default.email('Informe um e-mail válido.'),
            password: zod_1.default.string().min(6, 'A senha deve ter pelo menos 6 caracteres.'),
            passwordConfirm: zod_1.default.string().min(6, 'A confirmação da senha deve ter pelo menos 6 caracteres.')
        }).refine((data) => data.password === data.passwordConfirm, {
            message: 'As senhas não coincidem.',
            path: ['passwordConfirm']
        });
        try {
            // Validate data
            const { name, email, password } = signupSchema.parse(req.body);
            /// Hash password
            const hashedPassword = await (0, bcrypt_1.hash)(password, 8);
            // Send data to database
            users.push({ name, email, password: hashedPassword });
            // Send response
            res.status(201).send('Usuário cadastrado com sucesso.');
        }
        catch (error) {
            // Validation errors
            if (error instanceof zod_1.default.ZodError) {
                return res.status(400).json({ errors: error });
            }
            // Other errors
            res.status(500).send('Erro no servidor.');
        }
    }
    async signin(req, res) {
        // Criteria to validate input
        const signinSchema = zod_1.default.object({
            email: zod_1.default.email('Informe um e-mail válido.'),
            password: zod_1.default.string().min(6, 'A senha deve ter pelo menos 6 caracteres.')
        });
        try {
            // Validate data
            const { email, password } = signinSchema.parse(req.body);
            // Check if user exists
            const user = users.find((user) => user.email === email);
            if (!user) {
                return res.status(401).send('E-mail não encontrado.');
            }
            // Check is password is valid
            const isPasswordValid = await (0, bcrypt_1.compare)(password, user.password);
            if (!isPasswordValid) {
                return res.status(401).send('Senha incorreta.');
            }
            // Generate JWT token
            const token = jsonwebtoken_1.default.sign({ email: user.email }, process.env.JWT_SECRET);
            // Send response
            res.status(200).json({
                message: 'Usuário autenticado com sucesso.',
                token
            });
        }
        catch (error) {
            // Validation errors
            if (error instanceof zod_1.default.ZodError) {
                return res.status(400).json({ errors: error });
            }
            // Other errors
            res.status(500).send('Internal Server Error 22');
        }
    }
}
exports.AuthController = AuthController;
//# sourceMappingURL=auth.controller.js.map