const notFound = (req, res, next) => {
    const error = new Error(`Route not found: ${req.originalUrl}`);

    res.status(404);
    next(error);
};


const errorHandler = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    let statusCode = res.statusCode === 200
        ? err.statusCode || err.status || 500
        : res.statusCode;

    let message = err.message || "Internal Server Error";

    // Invalid MongoDB ID
    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid ID";
    }

    // MongoDB duplicate key
    if (err.code === 11000) {
        statusCode = 400;
        message = "Duplicate value";
    }

    // Mongoose validation error
    if (err.name === "ValidationError") {
        statusCode = 400;
        message = Object.values(err.errors)
            .map(error => error.message)
            .join(", ");
    }

    const isProduction = process.env.NODE_ENV === "production";
    if (statusCode >= 500) {
        console.error("API error:", err.message);
    }

    res.status(statusCode).json({
        success: false,
        message: isProduction && statusCode >= 500
            ? "Internal Server Error"
            : message,
        ...(!isProduction && {
            stack: err.stack
        })
    });
};


module.exports = {
    notFound,
    errorHandler
};