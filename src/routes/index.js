const express = require('express');
const authRoutes = require('./authRoutes');
const userRoutes = require('./userRoutes');
const recordRoutes = require('./recordRoutes');
const dashboardRoutes = require('./dashboardRoutes');

const router = express.Router();

/**
 * Mount all routes
 */
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/records', recordRoutes);
router.use('/dashboard', dashboardRoutes);

/**
 * API Status
 */
router.get('/health', (req, res) => {
  res.json({ status: 'API is running' });
});

module.exports = router;
