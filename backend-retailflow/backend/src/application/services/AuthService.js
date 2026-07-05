
class AuthService {
  constructor({ authRepository }) {
    this.authRepository = authRepository;
  }

  async loginCliente(correo, contraseña) {
    return await this.authRepository.loginCliente(correo, contraseña);
  }

  async registerCliente(data) {
    return await this.authRepository.registerCliente(data);
  }

  async loginEmpleado(correo, contraseña) { 
    return await this.authRepository.loginEmpleado(correo, contraseña);
  }
}

module.exports = AuthService;
