const app = require('./app');
const env = require('./config/env');
const { connectDB, sequelize } = require('./config/database');
const logger = require('./utils/logger');

// Load all model associations before syncing/using them.
require('./models');

const start = async () => {
  await connectDB();

  const server = app.listen(env.port, () => {
    logger.info(`Bookstore API running in ${env.nodeEnv} mode on port ${env.port}`);
    logger.info(`Swagger docs available at http://localhost:${env.port}/api-docs`);
  });

  const shutdown = async (signal) => {
    logger.info(`${signal} received. Shutting down gracefully...`);
    server.close(async () => {
      await sequelize.close();
      logger.info('Database connection closed. Process exiting.');
      process.exit(0);
    });
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));

  process.on('unhandledRejection', (reason) => {
    logger.error(`Unhandled Rejection: ${reason}`);
  });
};

start();
