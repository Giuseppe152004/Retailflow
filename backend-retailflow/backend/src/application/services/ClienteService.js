
class ClienteService {
  constructor({ clienteRepository }) {
    this.clienteRepository = clienteRepository;
  }

  async getAll() { return await this.clienteRepository.findAll(); }
  async getById(id) { return await this.clienteRepository.findById(id); }
  async create(data) { return await this.clienteRepository.create(data); }
  async update(id, data) { return await this.clienteRepository.update(id, data); }
  async delete(id) { return await this.clienteRepository.delete(id); }
}

module.exports = ClienteService;
