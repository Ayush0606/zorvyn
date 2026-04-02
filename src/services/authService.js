const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { APIError, successResponse } = require('../utils/response');
const { HTTP_STATUS } = require('../config/constants');
const logger = require('../utils/logger');

/**
 * Generate JWT Token
 */
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

/**
 * Verify JWT Token
 */
const verifyToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    throw new APIError('Invalid or expired token', HTTP_STATUS.UNAUTHORIZED);
  }
};

/**
 * Register User
 */
const registerUser = async (userData) => {
  const { name, email, password } = userData;

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new APIError('Email already registered', HTTP_STATUS.CONFLICT);
  }

  // Create new user
  const user = new User({
    name,
    email,
    password,
    role: 'viewer', // Default role
    status: 'active',
  });

  await user.save();
  logger.info(`✅ User registered: ${email}`);

  // Generate token
  const token = generateToken(user._id);

  return {
    user: user.toJSON(),
    token,
  };
};

/**
 * Login User
 */
const loginUser = async (loginData) => {
  const { email, password } = loginData;

  // Validate input
  if (!email || !password) {
    throw new APIError('Please provide email and password', HTTP_STATUS.BAD_REQUEST);
  }

  // Find user and get password field
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new APIError('Invalid email or password', HTTP_STATUS.UNAUTHORIZED);
  }

  // Check if user is active
  if (user.status !== 'active') {
    throw new APIError('User account is inactive', HTTP_STATUS.UNAUTHORIZED);
  }

  // Compare passwords
  const isPasswordCorrect = await user.comparePassword(password);
  if (!isPasswordCorrect) {
    throw new APIError('Invalid email or password', HTTP_STATUS.UNAUTHORIZED);
  }

  logger.info(`✅ User logged in: ${email}`);

  // Generate token
  const token = generateToken(user._id);

  return {
    user: user.toJSON(),
    token,
  };
};

/**
 * Get User by ID
 */
const getUserById = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new APIError('User not found', HTTP_STATUS.NOT_FOUND);
  }
  return user;
};

module.exports = {
  generateToken,
  verifyToken,
  registerUser,
  loginUser,
  getUserById,
};
