"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_controller_1 = require("../controllers/user.controller");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const userRoutes = (0, express_1.Router)();
const userController = new user_controller_1.UserController();
userRoutes.get('/contracts', auth_middleware_1.authMiddleware, userController.getContracts);
exports.default = userRoutes;
//# sourceMappingURL=user.routes.js.map