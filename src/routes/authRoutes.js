const express = require('express');
const authController = require('../controllers/authController');
const { authenticate } = require('../middleware/auth');
const { validate } = require('../utils/validation');
const { validationSchemas } = require('../utils/validation');

const router = express.Router();

/**
 * Public Routes
 */

// POST /api/v1/auth/register
router.post('/register', validate(validationSchemas.register), authController.register);

// POST /api/v1/auth/login
router.post('/login', validate(validationSchemas.login), authController.login);

/**
 * Protected Routes
 */

// GET /api/v1/auth/me
router.get('/me', authenticate, authController.getCurrentUser);

module.exports = router;
