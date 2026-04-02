const authService = require('../services/authService');
const { APIError } = require('../utils/response');
const { HTTP_STATUS } = require('../config/constants');
const logger = require('../utils/logger');

/**
 * Authentication Middleware
 * Verifies JWT token and attaches user to request
 */
const authenticate = async (req, res, next) => {
  try {
    // Get token from header
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      throw new APIError('No token provided', HTTP_STATUS.UNAUTHORIZED);
    }

    // Verify token
    const decoded = authService.verifyToken(token);

    // Attach user id and role to request
    req.user = {
      userId: decoded.userId,
    };

    // Get user details
    const user = await authService.getUserById(decoded.userId);
    req.user.role = user.role;
    req.user.email = user.email;

    logger.debug('✅ User authenticated', { userId: req.user.userId });
    next();
  } catch (error) {
    next(error);
  }
};

/**
 * Authorization Middleware
 * Check if user has required role
 */
const authorize = (...allowedRoles) => (req, res, next) => {
  if (!req.user) {
    const error = new APIError('Authentication required', HTTP_STATUS.UNAUTHORIZED);
    return next(error);
  }

  if (!allowedRoles.includes(req.user.role)) {
    const error = new APIError(
      'Unauthorized: Insufficient permissions',
      HTTP_STATUS.FORBIDDEN
    );
    logger.warn(`⚠️  Authorization failed for user ${req.user.userId} with role ${req.user.role}`);
    return next(error);
  }

  logger.debug(`✅ Authorization passed for ${req.user.email}`);
  next();
};

/**
 * Optional Authentication (doesn't throw, just attaches user if token valid)
 */
const optionalAuth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (token) {
      const decoded = authService.verifyToken(token);
      const user = await authService.getUserById(decoded.userId);
      req.user = {
        userId: decoded.userId,
        role: user.role,
        email: user.email,
      };
    }
  } catch (error) {
    logger.debug('Optional auth skipped', { reason: error.message });
  }

  next();
};

module.exports = {
  authenticate,
  authorize,
  optionalAuth,
};
