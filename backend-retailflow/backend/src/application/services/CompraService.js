
class CompraService {
  constructor({ compraRepository }) {
    this.compraRepository = compraRepository;
  }

  async getAllCompras() {
    return await this.compraRepository.getAll();
  }

  async getCompraById(id) {
    return await this.compraRepository.getById(id);
  }

  async procesarCompra(data) {
    return await this.compraRepository.procesarCompra(data);
  }
}

module.exports = CompraService;
