const jwt = require('jsonwebtoken');
const ApiResponse = require('../helpers/ApiResponse');

exports.authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return ApiResponse.error(res, 'No se proporcionó un token de autenticación', 401);
  }

  try {
    const secret = process.env.JWT_SECRET || 'retailflow_super_secret_key_2026';
    const decoded = jwt.verify(token, secret);
    req.user = decoded;
    next();
  } catch (error) {
    return ApiResponse.error(res, 'Token inválido o expirado', 401);
  }
};
