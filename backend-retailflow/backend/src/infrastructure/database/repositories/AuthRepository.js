const { Cliente, Empleado } = require('../models');
const jwt = require('jsonwebtoken');

class AuthRepository {
  /**
   * Login for Cliente
   */
  async loginCliente(correo, password) {
    const cliente = await Cliente.findOne({ correo });
    if (!cliente) {
      throw new Error('Usuario (correo) no encontrado');
    }

    const isMatch = await cliente.comparePassword(password);
    if (!isMatch) {
      throw new Error('Contraseña incorrecta');
    }

    return this.generateToken(cliente, 'cliente');
  }

  /**
   * Register for Cliente
   */
  async registerCliente(data) {
    const cliente = new Cliente(data);
    await cliente.save();
    return this.generateToken(cliente, 'cliente');
  }

  /**
   * Login for Empleado
   */
  async loginEmpleado(correo, password) {
    const empleado = await Empleado.findOne({ correo: correo, activo: { $ne: false } });
    if (!empleado) {
      throw new Error('Usuario (correo) no encontrado o inactivo');
    }

    const isMatch = await empleado.comparePassword(password);
    if (!isMatch) {
      throw new Error('Contraseña incorrecta');
    }

    // Update ultimo_login
    empleado.ultimo_login = new Date();
    await empleado.save();

    return this.generateToken(empleado, 'empleado', empleado.cargo);
  }

  /**
   * Helper to generate JWT token
   */
  generateToken(user, role, cargo = null) {
    // Generate a simple token (normally secret comes from .env)
    const secret = process.env.JWT_SECRET || 'retailflow_super_secret_key_2026';
    const payload = { id: user._id, role, nombre: user.nombre };
    if (cargo) payload.cargo = cargo;
    
    const token = jwt.sign(
      payload,
      secret,
      { expiresIn: '30d' }
    );

    return {
      _id: user._id,
      nombre: user.nombre,
      role: role,
      cargo: cargo,
      token,
    };
  }
}

module.exports = AuthRepository;
