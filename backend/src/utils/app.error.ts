class AppError {
    message: string
    statusCode: number

    constructor(message: string, statusCode: number = 400) {
        this.message = message
        this.statusCode = statusCode
    }
}

/**
 * Custom error class to define the format of errors
 * err gets only the message, so with this class we can return the status code as well
 */

export { AppError }