"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const app_error_1 = require("../utils/app.error");
const zod_1 = require("zod");
function errorHandler(error, req, res, next) {
    if (error instanceof app_error_1.AppError) {
        return res.status(error.statusCode).json({ message: error.message });
    }
    if (error instanceof zod_1.ZodError) {
        return res.status(400).json({
            message: "Validation error",
            issues: error.issues,
        });
    }
    return res.status(500).json({ message: error.message });
}
/*
 * Error handling middleware for Express
 * This middleware catches errors thrown in the application and formats them
 * before sending a response to the client.
 */ 
//# sourceMappingURL=error.handler.js.map