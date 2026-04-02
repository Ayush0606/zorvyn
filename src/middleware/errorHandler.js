const { APIError, errorResponse } = require('../utils/response');
const logger = require('../utils/logger');

/**
 * Global Error Handler Middleware
 * Should be the last middleware in the chain
 */
const errorHandler = (err, req, res, next) => {
  const error = err instanceof APIError ? err : null;

  // Handle specific error types
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors)
      .map((e) => e.message)
      .join(', ');
    return res.status(400).json(errorResponse(message, 400));
  }

  if (err.name === 'CastError') {
    return res.status(400).json(errorResponse('Invalid ID format', 400));
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    const message = `${field} already exists`;
    return res.status(409).json(errorResponse(message, 409));
  }

  // Handle API Errors
  if (error) {
    logger.error(`🚨 API Error: ${error.message}`, error.statusCode);
    return res.status(error.statusCode).json(errorResponse(error.message, error.statusCode));
  }

  // Handle JWT Errors
  if (err.name === 'JsonWebTokenError') {
    logger.error('🚨 Invalid token');
    return res.status(401).json(errorResponse('Invalid token', 401));
  }

  if (err.name === 'TokenExpiredError') {
    logger.error('🚨 Token expired');
    return res.status(401).json(errorResponse('Token expired', 401));
  }

  // Generic error handler
  logger.error(`🚨 Unexpected error: ${err.message}`, err);
  return res.status(500).json(
    errorResponse('Internal server error', 500)
  );
};

/**
 * 404 Not Found Handler
 */
const notFoundHandler = (req, res) => {
  res.status(404).json(
    errorResponse(`${req.method} ${req.originalUrl} not found`, 404)
  );
};

module.exports = {
  errorHandler,
  notFoundHandler,
};
