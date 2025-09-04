"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("../controllers/auth.controller");
// Route to create user and route to login 
const authRoutes = (0, express_1.Router)();
const authController = new auth_controller_1.AuthController();
authRoutes.post('/signup', authController.signup);
authRoutes.post('/signin', authController.signin);
exports.default = authRoutes;
//# sourceMappingURL=auth.routes.js.map