
class ProductoProveedorService {
  constructor({ productoProveedorRepository }) {
    this.productoProveedorRepository = productoProveedorRepository;
  }

  async getAll(filters) { return await this.productoProveedorRepository.findAll(filters); }
  async create(data) { return await this.productoProveedorRepository.create(data); }
  async delete(id) { return await this.productoProveedorRepository.delete(id); }
}

module.exports = ProductoProveedorService;
