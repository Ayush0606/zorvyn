/**
 * Simple Logger Utility
 * Replace with winston or other logging library in production
 */

const LOG_LEVELS = {
  ERROR: '❌ ERROR',
  WARN: '⚠️  WARN',
  INFO: 'ℹ️  INFO',
  DEBUG: '🔍 DEBUG',
};

const logger = {
  error: (message, error = null) => {
    console.error(`${LOG_LEVELS.ERROR}:`, message);
    if (error) console.error(error);
  },

  warn: (message) => {
    console.warn(`${LOG_LEVELS.WARN}:`, message);
  },

  info: (message) => {
    console.log(`${LOG_LEVELS.INFO}:`, message);
  },

  debug: (message, data = null) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`${LOG_LEVELS.DEBUG}:`, message);
      if (data) console.log(data);
    }
  },
};

module.exports = logger;
