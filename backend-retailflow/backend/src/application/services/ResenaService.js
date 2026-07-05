
class ResenaService {
  constructor({ resenaRepository }) {
    this.resenaRepository = resenaRepository;
  }

  async getAll(filters) { return await this.resenaRepository.findAll(filters); }
  async getById(id) { return await this.resenaRepository.findById(id); }
  async create(data) { return await this.resenaRepository.create(data); }
  async delete(id) { return await this.resenaRepository.delete(id); }
}

module.exports = ResenaService;
