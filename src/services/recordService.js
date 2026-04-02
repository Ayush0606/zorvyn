const Record = require('../models/Record');
const { APIError } = require('../utils/response');
const { HTTP_STATUS } = require('../config/constants');
const logger = require('../utils/logger');

/**
 * Create Financial Record
 */
const createRecord = async (recordData, userId) => {
  const record = new Record({
    ...recordData,
    createdBy: userId,
  });

  await record.save();
  await record.populate('createdBy', 'name email');
  logger.info(`✅ Record created: ${record._id}`);

  return record;
};

/**
 * Get Records with Filtering
 */
const getRecords = async (filters = {}, userId = null, userRole = null) => {
  const {
    type,
    category,
    startDate,
    endDate,
    page = 1,
    limit = 10,
  } = filters;

  // Build query
  const query = {};

  // Filter by type if provided
  if (type) query.type = type;

  // Filter by category if provided
  if (category) query.category = new RegExp(category, 'i');

  // Filter by date range if provided
  if (startDate || endDate) {
    query.date = {};
    if (startDate) query.date.$gte = new Date(startDate);
    if (endDate) query.date.$lte = new Date(endDate);
  }

  // Regular users can only see their own records
  if (userRole !== 'admin') {
    query.createdBy = userId;
  }

  // Execute query with pagination
  const skip = (page - 1) * limit;
  const records = await Record.find(query)
    .populate('createdBy', 'name email')
    .skip(skip)
    .limit(limit)
    .sort({ date: -1 });

  const total = await Record.countDocuments(query);

  return {
    records,
    pagination: {
      total,
      page,
      limit,
      pages: Math.ceil(total / limit),
    },
  };
};

/**
 * Get Record by ID
 */
const getRecordById = async (recordId, userId = null, userRole = null) => {
  const record = await Record.findById(recordId).populate('createdBy', 'name email');

  if (!record) {
    throw new APIError('Record not found', HTTP_STATUS.NOT_FOUND);
  }

  // Check authorization
  if (userRole !== 'admin' && record.createdBy._id.toString() !== userId) {
    throw new APIError('Unauthorized to access this record', HTTP_STATUS.FORBIDDEN);
  }

  return record;
};

/**
 * Update Record
 */
const updateRecord = async (recordId, updateData, userId, userRole = null) => {
  const record = await Record.findById(recordId);

  if (!record) {
    throw new APIError('Record not found', HTTP_STATUS.NOT_FOUND);
  }

  // Check authorization
  if (userRole !== 'admin' && record.createdBy.toString() !== userId) {
    throw new APIError('Unauthorized to update this record', HTTP_STATUS.FORBIDDEN);
  }

  // Update fields
  Object.assign(record, updateData);
  await record.save();
  await record.populate('createdBy', 'name email');

  logger.info(`✅ Record updated: ${record._id}`);
  return record;
};

/**
 * Delete Record (Soft Delete)
 */
const deleteRecord = async (recordId, userId, userRole = null) => {
  const record = await Record.findById(recordId);

  if (!record) {
    throw new APIError('Record not found', HTTP_STATUS.NOT_FOUND);
  }

  // Check authorization
  if (userRole !== 'admin' && record.createdBy.toString() !== userId) {
    throw new APIError('Unauthorized to delete this record', HTTP_STATUS.FORBIDDEN);
  }

  // Soft delete
  record.isDeleted = true;
  await record.save();

  logger.info(`✅ Record deleted: ${record._id}`);
  return { message: 'Record deleted successfully' };
};

module.exports = {
  createRecord,
  getRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
};
