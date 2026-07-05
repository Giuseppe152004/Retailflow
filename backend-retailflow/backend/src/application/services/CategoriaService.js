
class CategoriaService {
  constructor({ categoriaRepository }) {
    this.categoriaRepository = categoriaRepository;
  }

  async getAll() { return await this.categoriaRepository.findAll(); }
  async getById(id) { return await this.categoriaRepository.findById(id); }
  async create(data) { return await this.categoriaRepository.create(data); }
  async update(id, data) { return await this.categoriaRepository.update(id, data); }
  async delete(id) { return await this.categoriaRepository.delete(id); }
}

module.exports = CategoriaService;
