const ApiError = require('../utils/ApiError');
const logger = require('../utils/logger');
const env = require('../config/env');

/** 404 handler for unmatched routes — placed after all routes. */
const notFound = (req, res, next) => {
  next(ApiError.notFound(`Route not found: ${req.method} ${req.originalUrl}`));
};

/**
 * Converts known error types (Sequelize, JWT, Multer, etc.) into ApiError
 * so the final handler always deals with a consistent shape.
 */
const normalizeError = (err) => {
  if (err instanceof ApiError) return err;

  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    const details = err.errors?.map((e) => ({ field: e.path, message: e.message })) || [];
    return ApiError.badRequest('Validation failed', details);
  }

  if (err.name === 'SequelizeForeignKeyConstraintError') {
    return ApiError.badRequest('Invalid reference to a related resource');
  }

  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return ApiError.unauthorized('Invalid or expired token');
  }

  if (err.name === 'MulterError') {
    return ApiError.badRequest(`File upload error: ${err.message}`);
  }

  return ApiError.internal(err.message || 'Internal server error');
};

/** Global error-handling middleware — must be registered last. */
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  const apiError = normalizeError(err);

  if (!apiError.isOperational || apiError.statusCode >= 500) {
    logger.error(`${req.method} ${req.originalUrl} - ${err.stack || err.message}`);
  } else {
    logger.warn(`${req.method} ${req.originalUrl} - ${apiError.message}`);
  }

  const response = {
    success: false,
    message: apiError.message,
    ...(apiError.details?.length ? { details: apiError.details } : {}),
    ...(env.isProd ? {} : { stack: err.stack }),
  };

  res.status(apiError.statusCode).json(response);
};

module.exports = { notFound, errorHandler };
