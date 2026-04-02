require('dotenv').config();
const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');
const logger = require('./utils/logger');

const app = express();

/**
 * Middleware Setup
 */

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// CORS
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true,
  })
);

// Request logging (simple)
app.use((req, res, next) => {
  logger.debug(`${req.method} ${req.originalUrl}`);
  next();
});

/**
 * Routes
 */
app.use(`/api/${process.env.API_VERSION || 'v1'}`, routes);

/**
 * Error & 404 Handling
 */
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
