const User = require('../models/User');
const { APIError } = require('../utils/response');
const { HTTP_STATUS } = require('../config/constants');
const logger = require('../utils/logger');

/**
 * Get All Users (Admin only)
 */
const getAllUsers = async (filters = {}) => {
  const { role, status, page = 1, limit = 10 } = filters;

  // Build query
  const query = {};
  if (role) query.role = role;
  if (status) query.status = status;

  // Execute query with pagination
  const skip = (page - 1) * limit;
  const users = await User.find(query).skip(skip).limit(limit).sort({ createdAt: -1 });
  const total = await User.countDocuments(query);

  return {
    users,
    pagination: {
      total,
      page,
      limit,
      pages: Math.ceil(total / limit),
    },
  };
};

/**
 * Update User (Admin only)
 */
const updateUser = async (userId, updateData) => {
  const { role, status } = updateData;

  // Find user
  const user = await User.findById(userId);
  if (!user) {
    throw new APIError('User not found', HTTP_STATUS.NOT_FOUND);
  }

  // Update fields
  if (role) user.role = role;
  if (status) user.status = status;

  await user.save();
  logger.info(`✅ User updated: ${user.email}`);

  return user;
};

/**
 * Get User Profile
 */
const getUserProfile = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new APIError('User not found', HTTP_STATUS.NOT_FOUND);
  }
  return user;
};

/**
 * Get All Users with Analytics
 */
const getUserAnalytics = async () => {
  const totalUsers = await User.countDocuments({});
  const activeUsers = await User.countDocuments({ status: 'active' });
  const usersByRole = await User.aggregate([
    {
      $group: {
        _id: '$role',
        count: { $sum: 1 },
      },
    },
  ]);

  return {
    totalUsers,
    activeUsers,
    inactiveUsers: totalUsers - activeUsers,
    usersByRole,
  };
};

module.exports = {
  getAllUsers,
  updateUser,
  getUserProfile,
  getUserAnalytics,
};
