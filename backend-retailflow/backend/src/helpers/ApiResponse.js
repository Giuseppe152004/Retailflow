/**
 * ApiResponse helper — Consistent JSON response format across all endpoints.
 */

class ApiResponse {
  /**
   * Success response
   */
  static success(res, data = null, message = null, statusCode = 200) {
    return res.status(statusCode).json({
      success: true,
      data,
      message,
      error: null,
    });
  }

  /**
   * Created response (201)
   */
  static created(res, data = null, message = null) {
    return ApiResponse.success(res, data, message, 201);
  }

  /**
   * Error response
   */
  static error(res, error, statusCode = 500) {
    return res.status(statusCode).json({
      success: false,
      data: null,
      message: null,
      error: typeof error === 'string' ? error : error.message || 'Error interno del servidor',
    });
  }

  /**
   * Not Found (404)
   */
  static notFound(res, message = 'Recurso no encontrado') {
    return ApiResponse.error(res, message, 404);
  }

  /**
   * Bad Request (400)
   */
  static badRequest(res, message = 'Solicitud inválida') {
    return ApiResponse.error(res, message, 400);
  }

  /**
   * Conflict (409) — used for stock issues
   */
  static conflict(res, message) {
    return ApiResponse.error(res, message, 409);
  }
}

module.exports = ApiResponse;
