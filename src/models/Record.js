const mongoose = require('mongoose');
const { RECORD_TYPES } = require('../config/constants');

const recordSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: [true, 'Please provide an amount'],
      min: [0.01, 'Amount must be greater than 0'],
    },
    type: {
      type: String,
      enum: {
        values: [RECORD_TYPES.INCOME, RECORD_TYPES.EXPENSE],
        message: `Type must be either ${RECORD_TYPES.INCOME} or ${RECORD_TYPES.EXPENSE}`,
      },
      required: [true, 'Please specify record type'],
    },
    category: {
      type: String,
      required: [true, 'Please provide a category'],
      trim: true,
      maxlength: [50, 'Category cannot exceed 50 characters'],
    },
    date: {
      type: Date,
      required: [true, 'Please provide a date'],
      default: Date.now,
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [500, 'Notes cannot exceed 500 characters'],
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Please specify who created this record'],
    },
    isDeleted: {
      type: Boolean,
      default: false,
      select: false,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
recordSchema.index({ createdBy: 1, date: -1 });
recordSchema.index({ type: 1, date: -1 });
recordSchema.index({ category: 1 });

// Virtual for display
recordSchema.virtual('displayDate').get(function () {
  return this.date.toLocaleDateString();
});

const Record = mongoose.model('Record', recordSchema);

module.exports = Record;
