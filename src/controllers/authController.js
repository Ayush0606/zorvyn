const authService = require('../services/authService');
const { successResponse, catchAsync, APIError } = require('../utils/response');
const { HTTP_STATUS } = require('../config/constants');

/**
 * Register User
 */
const register = catchAsync(async (req, res) => {
  const { user, token } = await authService.registerUser(req.validatedBody);

  res.status(HTTP_STATUS.CREATED).json(
    successResponse(
      { user, token },
      'User registered successfully',
      HTTP_STATUS.CREATED
    )
  );
});

/**
 * Login User
 */
const login = catchAsync(async (req, res) => {
  const { user, token } = await authService.loginUser(req.validatedBody);

  res.status(HTTP_STATUS.OK).json(
    successResponse({ user, token }, 'Login successful')
  );
});

/**
 * Get Current User Profile
 */
const getCurrentUser = catchAsync(async (req, res) => {
  const user = await authService.getUserById(req.user.userId);

  res.status(HTTP_STATUS.OK).json(
    successResponse(user, 'User profile retrieved')
  );
});

module.exports = {
  register,
  login,
  getCurrentUser,
};
