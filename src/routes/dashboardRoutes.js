const express = require('express');
const dashboardController = require('../controllers/dashboardController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

/**
 * All dashboard routes require authentication
 */
router.use(authenticate);

/**
 * Dashboard Routes
 */

// GET /api/v1/dashboard/summary - Get summary
router.get('/summary', dashboardController.getSummary);

// GET /api/v1/dashboard/category-wise - Get category-wise totals
router.get('/category-wise', dashboardController.getCategoryWiseTotals);

// GET /api/v1/dashboard/trends - Get monthly trends
router.get('/trends', dashboardController.getMonthlyTrends);

// GET /api/v1/dashboard/recent - Get recent transactions
router.get('/recent', dashboardController.getRecentTransactions);

module.exports = router;
