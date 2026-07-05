
class MetodoPagoService {
  constructor({ metodoPagoRepository }) {
    this.metodoPagoRepository = metodoPagoRepository;
  }

  async getAll() { return await this.metodoPagoRepository.findAll(); }
  async getById(id) { return await this.metodoPagoRepository.findById(id); }
  async create(data) { return await this.metodoPagoRepository.create(data); }
  async update(id, data) { return await this.metodoPagoRepository.update(id, data); }
  async delete(id) { return await this.metodoPagoRepository.delete(id); }
}

module.exports = MetodoPagoService;
