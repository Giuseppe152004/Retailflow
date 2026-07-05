
class ProveedorService {
  constructor({ proveedorRepository }) {
    this.proveedorRepository = proveedorRepository;
  }

  async getAll() { return await this.proveedorRepository.findAll(); }
  async getById(id) { return await this.proveedorRepository.findById(id); }
  async create(data) { return await this.proveedorRepository.create(data); }
  async update(id, data) { return await this.proveedorRepository.update(id, data); }
  async delete(id) { return await this.proveedorRepository.delete(id); }
}

module.exports = ProveedorService;
