"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
require("dotenv/config");
const error_handler_1 = require("./middlewares/error.handler");
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const user_routes_1 = __importDefault(require("./routes/user.routes"));
const contracts_routes_1 = __importDefault(require("./routes/contracts.routes"));
const app = (0, express_1.default)();
const port = 3333;
app.use(express_1.default.json());
app.use('/auth', auth_routes_1.default);
app.use('/user', user_routes_1.default);
app.use('/contracts', contracts_routes_1.default);
app.use(error_handler_1.errorHandler);
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});
//# sourceMappingURL=index.js.map