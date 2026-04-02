const recordService = require('../services/recordService');
const { successResponse, catchAsync } = require('../utils/response');
const { HTTP_STATUS } = require('../config/constants');

/**
 * Create Financial Record (Admin only)
 */
const createRecord = catchAsync(async (req, res) => {
  const record = await recordService.createRecord(req.validatedBody, req.user.userId);

  res.status(HTTP_STATUS.CREATED).json(
    successResponse(record, 'Record created successfully', HTTP_STATUS.CREATED)
  );
});

/**
 * Get Records
 */
const getRecords = catchAsync(async (req, res) => {
  const { type, category, startDate, endDate, page, limit } = req.query;

  const { records, pagination } = await recordService.getRecords(
    { type, category, startDate, endDate, page: parseInt(page) || 1, limit: parseInt(limit) || 10 },
    req.user.userId,
    req.user.role
  );

  res.status(HTTP_STATUS.OK).json(
    successResponse(
      { records, pagination },
      'Records retrieved successfully'
    )
  );
});

/**
 * Get Record by ID
 */
const getRecordById = catchAsync(async (req, res) => {
  const { recordId } = req.params;
  const record = await recordService.getRecordById(recordId, req.user.userId, req.user.role);

  res.status(HTTP_STATUS.OK).json(
    successResponse(record, 'Record retrieved successfully')
  );
});

/**
 * Update Record (Admin only)
 */
const updateRecord = catchAsync(async (req, res) => {
  const { recordId } = req.params;
  const record = await recordService.updateRecord(
    recordId,
    req.validatedBody,
    req.user.userId,
    req.user.role
  );

  res.status(HTTP_STATUS.OK).json(
    successResponse(record, 'Record updated successfully')
  );
});

/**
 * Delete Record (Admin only)
 */
const deleteRecord = catchAsync(async (req, res) => {
  const { recordId } = req.params;
  const result = await recordService.deleteRecord(
    recordId,
    req.user.userId,
    req.user.role
  );

  res.status(HTTP_STATUS.OK).json(
    successResponse(result, 'Record deleted successfully')
  );
});

module.exports = {
  createRecord,
  getRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
};
