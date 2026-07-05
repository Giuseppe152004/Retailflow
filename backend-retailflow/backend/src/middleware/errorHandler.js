/**
 * Global error handler middleware.
 * Catches all unhandled errors and returns structured ApiResponse.
 */

const ApiResponse = require('../helpers/ApiResponse');

const errorHandler = (err, req, res, next) => {
  console.error('❌ Unhandled Error:', err.message);
  if (process.env.NODE_ENV === 'development') {
    console.error(err.stack);
  }

  // Mongoose validation errors
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message).join(', ');
    return ApiResponse.badRequest(res, messages);
  }

  // Mongoose cast errors (invalid ObjectId format)
  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    return ApiResponse.badRequest(res, `ID inválido: ${err.value}`);
  }

  // Mongoose duplicate key errors (code 11000)
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern).join(', ');
    return ApiResponse.conflict(res, `Ya existe un registro con ese valor de: ${field}`);
  }

  // Custom business logic errors (thrown by repositories)
  if (err.message.includes('Stock insuficiente') ||
      err.message.includes('no encontrado') ||
      err.message.includes('debe contener') ||
      err.message.includes('debe ser mayor') ||
      err.message.includes('debe tener')) {
    return ApiResponse.conflict(res, err.message);
  }

  // Default 500
  return ApiResponse.error(res, 'Error interno del servidor');
};

module.exports = errorHandler;
