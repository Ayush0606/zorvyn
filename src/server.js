require('dotenv').config();
const app = require('./app');
const { connectDB } = require('./config/database');
const logger = require('./utils/logger');

const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';

/**
 * Start Server
 */
const startServer = async () => {
  try {
    // Connect to Database
    await connectDB();

    // Start Express Server
    app.listen(PORT, () => {
      logger.info(`
╔══════════════════════════════════════════════════════════╗
║                 ZORVYN Finance API                       ║
║                  Started Successfully                    ║
╠══════════════════════════════════════════════════════════╣
║ 🚀 Server running on: http://localhost:${PORT}
║ 📦 Environment: ${NODE_ENV}
║ 📡 API Version: v1
║ 🔗 API URL: http://localhost:${PORT}/api/v1
╚══════════════════════════════════════════════════════════╝
      `);
    });
  } catch (error) {
    logger.error('❌ Server startup failed:', error);
    process.exit(1);
  }
};

// Handle unhandled promise rejections
process.on('unhandledRejection', (error) => {
  logger.error('💥 Unhandled Promise Rejection:', error);
  process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  logger.error('💥 Uncaught Exception:', error);
  process.exit(1);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM received. Shutting down gracefully...');
  process.exit(0);
});

// Start the server
startServer();
