
const ApiResponse = require('../../../helpers/ApiResponse');

class AuthController {
  constructor({ authService }) {
    this.authService = authService;
  }
  loginCliente = async (req, res, next) => {
    try {
      const { correo, contraseña } = req.body;
      if (!correo || !contraseña) return ApiResponse.badRequest(res, 'Por favor provea correo y contraseña');
      const authData = await this.authService.loginCliente(correo, contraseña);
      return ApiResponse.success(res, authData, 'Login de cliente exitoso');
    } catch (error) {
      if (error.message.includes('encontrado') || error.message.includes('incorrecta')) {
        return res.status(401).json({ success: false, data: null, message: error.message, error: error.message });
      }
      next(error);
    }
  }
  registerCliente = async (req, res, next) => {
    try {
      const { nombre, telefono, correo, contraseña } = req.body;
      if (!nombre || !correo || !contraseña) return ApiResponse.badRequest(res, 'Por favor provea nombre, correo y contraseña');
      const authData = await this.authService.registerCliente(req.body);
      return ApiResponse.created(res, authData, 'Cliente registrado exitosamente');
    } catch (error) {
      if (error.code === 11000) {
        return res.status(400).json({ success: false, data: null, message: 'El correo ya está registrado' });
      }
      next(error);
    }
  }
  loginEmpleado = async (req, res, next) => {
    try {
      const { correo, contraseña } = req.body;
      if (!correo || !contraseña) return ApiResponse.badRequest(res, 'Por favor provea correo y contraseña');
      const authData = await this.authService.loginEmpleado(correo, contraseña);
      return ApiResponse.success(res, authData, 'Login de empleado exitoso');
    } catch (error) {
      if (error.message.includes('encontrado') || error.message.includes('incorrecta')) {
        return res.status(401).json({ success: false, data: null, message: error.message, error: error.message });
      }
      next(error);
    }
  }
}

module.exports = AuthController;
