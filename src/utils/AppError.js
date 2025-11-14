class AppError extends Error{
    constructor(message, statusCode, code, details = null) {

        super(message);

        this.statusCode = statusCode;
        this.code = code || "Internal Error";
        this.details = details;

        this.isOperational = true;

        Error.captureStackTrace(this, this.constructor);

    }
}

module.exports = AppError;