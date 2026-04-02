const dashboardService = require('../services/dashboardService');
const { successResponse, catchAsync } = require('../utils/response');
const { HTTP_STATUS } = require('../config/constants');

/**
 * Get Dashboard Summary
 */
const getSummary = catchAsync(async (req, res) => {
  const { startDate, endDate } = req.query;

  const summary = await dashboardService.getDashboardSummary(
    req.user.userId,
    req.user.role,
    { startDate, endDate }
  );

  res.status(HTTP_STATUS.OK).json(
    successResponse(summary, 'Dashboard summary retrieved')
  );
});

/**
 * Get Category-wise Totals
 */
const getCategoryWiseTotals = catchAsync(async (req, res) => {
  const { startDate, endDate } = req.query;

  const categoryTotals = await dashboardService.getCategoryWiseTotals(
    req.user.userId,
    req.user.role,
    { startDate, endDate }
  );

  res.status(HTTP_STATUS.OK).json(
    successResponse(categoryTotals, 'Category-wise totals retrieved')
  );
});

/**
 * Get Monthly Trends
 */
const getMonthlyTrends = catchAsync(async (req, res) => {
  const { startDate, endDate } = req.query;

  const trends = await dashboardService.getMonthlyTrends(
    req.user.userId,
    req.user.role,
    { startDate, endDate }
  );

  res.status(HTTP_STATUS.OK).json(
    successResponse(trends, 'Monthly trends retrieved')
  );
});

/**
 * Get Recent Transactions
 */
const getRecentTransactions = catchAsync(async (req, res) => {
  const { limit = 5 } = req.query;

  const transactions = await dashboardService.getRecentTransactions(
    req.user.userId,
    req.user.role,
    parseInt(limit) || 5
  );

  res.status(HTTP_STATUS.OK).json(
    successResponse(transactions, 'Recent transactions retrieved')
  );
});

module.exports = {
  getSummary,
  getCategoryWiseTotals,
  getMonthlyTrends,
  getRecentTransactions,
};
