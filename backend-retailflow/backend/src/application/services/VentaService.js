
class VentaService {
  constructor({ ventaRepository }) {
    this.ventaRepository = ventaRepository;
  }

  async getAllVentas() {
    return await this.ventaRepository.getAll();
  }

  async getVentaById(id) {
    return await this.ventaRepository.getById(id);
  }

  async procesarVenta(data) {
    // Aquí irían validaciones de negocio adicionales si fueran necesarias
    // El repositorio maneja la transacción de base de datos
    return await this.ventaRepository.procesarVenta(data);
  }
}

module.exports = VentaService;
