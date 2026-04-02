const Joi = require('joi');
const { HTTP_STATUS } = require('../config/constants');
const { APIError } = require('./response');

/**
 * Validation Schemas
 */
const validationSchemas = {
  // User Registration
  register: Joi.object().keys({
    name: Joi.string().trim().required().min(3).max(50),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
  }),

  // User Login
  login: Joi.object().keys({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }),

  // Create Financial Record
  createRecord: Joi.object().keys({
    amount: Joi.number().positive().required(),
    type: Joi.string().valid('income', 'expense').required(),
    category: Joi.string().trim().required(),
    date: Joi.date().required(),
    notes: Joi.string().trim().max(500),
  }),

  // Update Financial Record
  updateRecord: Joi.object().keys({
    amount: Joi.number().positive(),
    type: Joi.string().valid('income', 'expense'),
    category: Joi.string().trim(),
    date: Joi.date(),
    notes: Joi.string().trim().max(500),
  }).min(1),

  // Update User (admin)
  updateUser: Joi.object().keys({
    role: Joi.string().valid('viewer', 'analyst', 'admin'),
    status: Joi.string().valid('active', 'inactive'),
  }).min(1),
};

/**
 * Validation Middleware
 */
const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const message = error.details.map((detail) => detail.message).join(', ');
    return next(new APIError(message, HTTP_STATUS.BAD_REQUEST));
  }

  req.validatedBody = value;
  next();
};

module.exports = {
  validationSchemas,
  validate,
};
