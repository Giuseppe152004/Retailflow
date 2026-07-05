
class ProductoService {
  constructor({ productoRepository }) {
    this.productoRepository = productoRepository;
  }

  async getAll(filters) { return await this.productoRepository.findAll(filters); }
  async getById(id) { return await this.productoRepository.findById(id); }
  async create(data) { return await this.productoRepository.create(data); }
  async update(id, data) { return await this.productoRepository.update(id, data); }
  async delete(id) { return await this.productoRepository.delete(id); }
}

module.exports = ProductoService;
