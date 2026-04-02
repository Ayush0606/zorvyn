const express = require('express');
const recordController = require('../controllers/recordController');
const { authenticate, authorize } = require('../middleware/auth');
const { validate } = require('../utils/validation');
const { validationSchemas } = require('../utils/validation');

const router = express.Router();

/**
 * All record routes require authentication
 */
router.use(authenticate);

/**
 * Public Routes (all authenticated users)
 */

// GET /api/v1/records - Get records
router.get('/', recordController.getRecords);

// GET /api/v1/records/:recordId - Get record by ID
router.get('/:recordId', recordController.getRecordById);

/**
 * Admin Routes
 */

// POST /api/v1/records - Create record
router.post(
  '/',
  authorize('admin'),
  validate(validationSchemas.createRecord),
  recordController.createRecord
);

// PUT /api/v1/records/:recordId - Update record
router.put(
  '/:recordId',
  authorize('admin'),
  validate(validationSchemas.updateRecord),
  recordController.updateRecord
);

// DELETE /api/v1/records/:recordId - Delete record
router.delete('/:recordId', authorize('admin'), recordController.deleteRecord);

module.exports = router;
