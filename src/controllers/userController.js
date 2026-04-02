const userService = require('../services/userService');
const { successResponse, catchAsync } = require('../utils/response');
const { HTTP_STATUS } = require('../config/constants');

/**
 * Get All Users (Admin only)
 */
const getAllUsers = catchAsync(async (req, res) => {
  const { role, status, page, limit } = req.query;

  const { users, pagination } = await userService.getAllUsers({
    role,
    status,
    page: parseInt(page) || 1,
    limit: parseInt(limit) || 10,
  });

  res.status(HTTP_STATUS.OK).json(
    successResponse(
      { users, pagination },
      'Users retrieved successfully'
    )
  );
});

/**
 * Update User (Admin only)
 */
const updateUser = catchAsync(async (req, res) => {
  const { userId } = req.params;
  const user = await userService.updateUser(userId, req.validatedBody);

  res.status(HTTP_STATUS.OK).json(
    successResponse(user, 'User updated successfully')
  );
});

/**
 * Get User Profile
 */
const getUserProfile = catchAsync(async (req, res) => {
  const { userId } = req.params;
  const user = await userService.getUserProfile(userId);

  res.status(HTTP_STATUS.OK).json(
    successResponse(user, 'User profile retrieved')
  );
});

/**
 * Get User Analytics (Admin only)
 */
const getUserAnalytics = catchAsync(async (req, res) => {
  const analytics = await userService.getUserAnalytics();

  res.status(HTTP_STATUS.OK).json(
    successResponse(analytics, 'User analytics retrieved')
  );
});

module.exports = {
  getAllUsers,
  updateUser,
  getUserProfile,
  getUserAnalytics,
};
