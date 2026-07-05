
class EmpleadoService {
  constructor({ empleadoRepository }) {
    this.empleadoRepository = empleadoRepository;
  }

  async getAll() { return await this.empleadoRepository.findAll(); }
  async getById(id) { return await this.empleadoRepository.findById(id); }
  async create(data) { return await this.empleadoRepository.create(data); }
  async update(id, data) { return await this.empleadoRepository.update(id, data); }
  async delete(id) { return await this.empleadoRepository.delete(id); }
}

module.exports = EmpleadoService;
