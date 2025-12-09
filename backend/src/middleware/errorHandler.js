/**
 * Central error handler middleware
 * Catches all errors from routes and responds with consistent JSON format
 */

const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message);

  // Default error response
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';
  let details = undefined;

  // Handle specific error types
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation error';
    details = Object.values(err.errors).map(e => e.message);
  }

  if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid ID format';
  }

  if (err.code === 11000) {
    // Duplicate key error
    statusCode = 400;
    message = 'This record already exists';
    const field = Object.keys(err.keyPattern)[0];
    details = `${field} must be unique`;
  }

  if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid token';
  }

  if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Token expired';
  }

  // Send error response
  res.status(statusCode).json({
    message,
    ...(details && { details })
  });
};

module.exports = errorHandler;
