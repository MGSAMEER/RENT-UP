const winston = require('winston');

// Custom error class
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

// Cast error handler
const handleCastErrorDB = (err) => {
  const message = `Invalid ${err.path}: ${err.value}`;
  return new AppError(message, 400);
};

// Duplicate field error handler
const handleDuplicateFieldsDB = (err) => {
  const value = err.errmsg.match(/(["'])(\\?.)*?\1/)[0];
  const message = `Duplicate field value: ${value}. Please use another value!`;
  return new AppError(message, 400);
};

// Validation error handler
const handleValidationErrorDB = (err) => {
  const errors = Object.values(err.errors).map(el => el.message);
  const message = `Invalid input data. ${errors.join('. ')}`;
  return new AppError(message, 400);
};

// JWT error handler
const handleJWTError = () =>
  new AppError('Invalid token. Please log in again!', 401);

// JWT expired error handler
const handleJWTExpiredError = () =>
  new AppError('Your token has expired! Please log in again.', 401);

// Send error in development
const sendErrorDev = (err, req, res) => {
  // A) API
  if (req.originalUrl.startsWith('/api')) {
    return res.status(err.statusCode).json({
      status: err.status,
      error: err,
      message: err.message,
      stack: err.stack
    });
  }

  // B) RENDERED WEBSITE
  console.error('ERROR 💥', err);
  return res.status(err.statusCode).render('error', {
    title: 'Something went wrong!',
    msg: err.message
  });
};

// Send error in production
const sendErrorProd = (err, req, res) => {
  // A) API
  if (req.originalUrl.startsWith('/api')) {
    // A) Operational, trusted error: send message to client
    if (err.isOperational) {
      return res.status(err.statusCode).json({
        status: err.status,
        message: err.message
      });
    }
    // B) Programming or other unknown error: don't leak error details
    // 1) Log error
    console.error('ERROR 💥', err);
    // 2) Send generic message
    return res.status(500).json({
      status: 'error',
      message: 'Something went very wrong!'
    });
  }

  // B) RENDERED WEBSITE
  // A) Operational, trusted error: send message to client
  if (err.isOperational) {
    return res.status(err.statusCode).render('error', {
      title: 'Something went wrong!',
      msg: err.message
    });
  }
  // B) Programming or other unknown error: don't leak error details
  // 1) Log error
  console.error('ERROR 💥', err);
  // 2) Send generic message
  return res.status(err.statusCode).render('error', {
    title: 'Something went wrong!',
    msg: 'Please try again later.'
  });
};

// Global error handler
const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  if (process.env.NODE_ENV === 'development') {
    sendErrorDev(err, req, res);
  } else if (process.env.NODE_ENV === 'production') {
    let error = { ...err };
    error.message = err.message;

    if (error.name === 'CastError') error = handleCastErrorDB(error);
    if (error.code === 11000) error = handleDuplicateFieldsDB(error);
    if (error.name === 'ValidationError') error = handleValidationErrorDB(error);
    if (error.name === 'JsonWebTokenError') error = handleJWTError();
    if (error.name === 'TokenExpiredError') error = handleJWTExpiredError();

    sendErrorProd(error, req, res);
  }
};

// Async error handler
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

// 404 handler
const notFound = (req, res, next) => {
  const error = new AppError(`Not found - ${req.originalUrl}`, 404);
  next(error);
};

// Validation error formatter
const formatValidationError = (errors) => {
  const formattedErrors = {};
  
  errors.forEach(error => {
    const field = error.path.join('.');
    formattedErrors[field] = error.message;
  });
  
  return formattedErrors;
};

// Database error handler
const handleDatabaseError = (error) => {
  let message = 'Database error occurred';
  let statusCode = 500;
  
  if (error.code === 11000) {
    // Duplicate key error
    const field = Object.keys(error.keyValue)[0];
    message = `${field} already exists`;
    statusCode = 409;
  } else if (error.name === 'ValidationError') {
    // Validation error
    message = 'Validation failed';
    statusCode = 400;
  } else if (error.name === 'CastError') {
    // Cast error
    message = 'Invalid ID format';
    statusCode = 400;
  }
  
  return new AppError(message, statusCode);
};

// Rate limit error handler
const handleRateLimitError = (req, res, next) => {
  const error = new AppError('Too many requests, please try again later', 429);
  next(error);
};

// File upload error handler
const handleFileUploadError = (error) => {
  let message = 'File upload error';
  let statusCode = 400;
  
  if (error.code === 'LIMIT_FILE_SIZE') {
    message = 'File size too large';
    statusCode = 413;
  } else if (error.code === 'LIMIT_FILE_COUNT') {
    message = 'Too many files uploaded';
    statusCode = 400;
  } else if (error.code === 'LIMIT_UNEXPECTED_FILE') {
    message = 'Unexpected file field';
    statusCode = 400;
  }
  
  return new AppError(message, statusCode);
};

// Payment error handler
const handlePaymentError = (error) => {
  let message = 'Payment processing error';
  let statusCode = 400;
  
  if (error.type === 'StripeCardError') {
    message = error.message;
    statusCode = 400;
  } else if (error.type === 'StripeInvalidRequestError') {
    message = 'Invalid payment request';
    statusCode = 400;
  } else if (error.type === 'StripeAPIError') {
    message = 'Payment service unavailable';
    statusCode = 503;
  }
  
  return new AppError(message, statusCode);
};

// External API error handler
const handleExternalAPIError = (error, serviceName) => {
  let message = `${serviceName} service error`;
  let statusCode = 503;
  
  if (error.response) {
    statusCode = error.response.status;
    message = error.response.data.message || message;
  } else if (error.request) {
    message = `${serviceName} service unavailable`;
    statusCode = 503;
  }
  
  return new AppError(message, statusCode);
};

// Logging error
const logError = (error, req = null) => {
  const errorLog = {
    message: error.message,
    stack: error.stack,
    timestamp: new Date().toISOString(),
    url: req ? req.originalUrl : null,
    method: req ? req.method : null,
    ip: req ? req.ip : null,
    userAgent: req ? req.get('User-Agent') : null,
    userId: req && req.user ? req.user._id : null
  };
  
  // Log to Winston or external logging service
  if (process.env.NODE_ENV === 'production') {
    winston.error('Application Error:', errorLog);
  } else {
    console.error('Application Error:', errorLog);
  }
};

module.exports = {
  AppError,
  errorHandler,
  asyncHandler,
  notFound,
  formatValidationError,
  handleDatabaseError,
  handleRateLimitError,
  handleFileUploadError,
  handlePaymentError,
  handleExternalAPIError,
  logError
};
