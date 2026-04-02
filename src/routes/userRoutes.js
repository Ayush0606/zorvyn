const express = require('express');
const userController = require('../controllers/userController');
const { authenticate, authorize } = require('../middleware/auth');
const { validate } = require('../utils/validation');
const { validationSchemas } = require('../utils/validation');

const router = express.Router();

/**
 * All user routes require authentication
 */
router.use(authenticate);

/**
 * Admin Routes
 */

// GET /api/v1/users - Get all users
router.get('/', authorize('admin'), userController.getAllUsers);

// GET /api/v1/users/analytics - Get user analytics
router.get('/analytics', authorize('admin'), userController.getUserAnalytics);

// GET /api/v1/users/:userId - Get user profile
router.get('/:userId', userController.getUserProfile);

// PUT /api/v1/users/:userId - Update user
router.put(
  '/:userId',
  authorize('admin'),
  validate(validationSchemas.updateUser),
  userController.updateUser
);

module.exports = router;
