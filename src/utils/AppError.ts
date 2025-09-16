export default class AppError extends Error {
    status: string;
    statusCode: number;
    isOperational: boolean;

    constructor(message: string, statusCode: number = 500) {
        super(message); // Call the parent class (Error) constructor with the message

        this.statusCode = statusCode;
        // Set the status based on the status code
        this.status = statusCode.toString().startsWith("4") ? "fail" : "error";
        // Mark the error as operational
        this.isOperational = true;

        // Capture the stack trace, excluding the constructor call
        Error.captureStackTrace(this, this.constructor);
    }
}
