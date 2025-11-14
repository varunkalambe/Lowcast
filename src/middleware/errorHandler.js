// Global error handling middleware
const AppError = require('../utils/AppError');

const errorHandler = (err, req, res, next) => {
  console.error("🔥 Error caught by global handler:");
  console.error(err);

  // Handle operational errors (known, expected ones)
  if (err.isOperational) {
    return res.status(err.statusCode || 500).json({
      success: false,
      code: err.code || "INTERNAL_ERROR",
      message: err.message || "Something went wrong",
      details: err.details || null,
      path: req.originalUrl,
      timestamp: new Date().toISOString(),
    });
  }

  // Handle programming or unknown errors
  return res.status(500).json({
    success: false,
    code: "UNEXPECTED_ERROR",
    message: "Something went very wrong.",
    path: req.originalUrl,
    timestamp: new Date().toISOString(),
  });
};

module.exports = errorHandler;
