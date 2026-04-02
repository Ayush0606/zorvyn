const { HTTP_STATUS } = require('../config/constants');

/**
 * Custom API Error Class
 */
class APIError extends Error {
  constructor(message, statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR, errorCode = null) {
    super(message);
    this.statusCode = statusCode;
    this.errorCode = errorCode;
    this.timestamp = new Date().toISOString();
  }
}

/**
 * Success Response Builder
 */
const successResponse = (data, message = 'Success', statusCode = HTTP_STATUS.OK) => ({
  success: true,
  statusCode,
  message,
  data,
  timestamp: new Date().toISOString(),
});

/**
 * Error Response Builder
 */
const errorResponse = (message, statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR, errorCode = null) => ({
  success: false,
  statusCode,
  message,
  errorCode,
  timestamp: new Date().toISOString(),
});

/**
 * Catch async errors wrapper
 */
const catchAsync = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = {
  APIError,
  successResponse,
  errorResponse,
  catchAsync,
};
