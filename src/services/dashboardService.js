const mongoose = require('mongoose');
const Record = require('../models/Record');
const { APIError } = require('../utils/response');
const logger = require('../utils/logger');

/**
 * Get Dashboard Summary
 */
const getDashboardSummary = async (userId, userRole, filters = {}) => {
  const { startDate, endDate } = filters;

  // Build match stage
  const matchStage = {};
  if (userRole !== 'admin') {
    matchStage.createdBy = new mongoose.Types.ObjectId(userId);
  }
  if (startDate || endDate) {
    matchStage.date = {};
    if (startDate) matchStage.date.$gte = new Date(startDate);
    if (endDate) matchStage.date.$lte = new Date(endDate);
  }

  // Get summary data
  const summary = await Record.aggregate([
    { $match: matchStage },
    {
      $facet: {
        totalIncome: [
          { $match: { type: 'income' } },
          { $group: { _id: null, total: { $sum: '$amount' } } },
        ],
        totalExpense: [
          { $match: { type: 'expense' } },
          { $group: { _id: null, total: { $sum: '$amount' } } },
        ],
      },
    },
  ]);

  const totalIncome = summary[0].totalIncome[0]?.total || 0;
  const totalExpense = summary[0].totalExpense[0]?.total || 0;
  const netBalance = totalIncome - totalExpense;

  return {
    totalIncome,
    totalExpense,
    netBalance,
  };
};

/**
 * Get Category-wise Totals
 */
const getCategoryWiseTotals = async (userId, userRole, filters = {}) => {
  const { startDate, endDate } = filters;

  // Build match stage
  const matchStage = {};
  if (userRole !== 'admin') {
    matchStage.createdBy = new mongoose.Types.ObjectId(userId);
  }
  if (startDate || endDate) {
    matchStage.date = {};
    if (startDate) matchStage.date.$gte = new Date(startDate);
    if (endDate) matchStage.date.$lte = new Date(endDate);
  }

  // Get category totals
  const categoryTotals = await Record.aggregate([
    { $match: matchStage },
    {
      $group: {
        _id: '$category',
        total: { $sum: '$amount' },
        count: { $sum: 1 },
        type: { $first: '$type' },
      },
    },
    { $sort: { total: -1 } },
  ]);

  return categoryTotals;
};

/**
 * Get Monthly Trends
 */
const getMonthlyTrends = async (userId, userRole, filters = {}) => {
  const { startDate, endDate } = filters;

  // Build match stage
  const matchStage = {};
  if (userRole !== 'admin') {
    matchStage.createdBy = new mongoose.Types.ObjectId(userId);
  }
  if (startDate || endDate) {
    matchStage.date = {};
    if (startDate) matchStage.date.$gte = new Date(startDate);
    if (endDate) matchStage.date.$lte = new Date(endDate);
  }

  // Get monthly trends
  const monthlyTrends = await Record.aggregate([
    { $match: matchStage },
    {
      $group: {
        _id: {
          year: { $year: '$date' },
          month: { $month: '$date' },
          type: '$type',
        },
        total: { $sum: '$amount' },
        count: { $sum: 1 },
      },
    },
    {
      $sort: {
        '_id.year': 1,
        '_id.month': 1,
      },
    },
  ]);

  // Transform data for better readability
  const trends = monthlyTrends.map((item) => ({
    year: item._id.year,
    month: item._id.month,
    type: item._id.type,
    total: item.total,
    count: item.count,
  }));

  return trends;
};

/**
 * Get Recent Transactions
 */
const getRecentTransactions = async (userId, userRole, limit = 5) => {
  const matchStage = {};
  if (userRole !== 'admin') {
    matchStage.createdBy = new mongoose.Types.ObjectId(userId);
  }

  const recentTransactions = await Record.find(matchStage)
    .populate('createdBy', 'name email')
    .sort({ date: -1, createdAt: -1 })
    .limit(limit);

  return recentTransactions;
};

module.exports = {
  getDashboardSummary,
  getCategoryWiseTotals,
  getMonthlyTrends,
  getRecentTransactions,
};
