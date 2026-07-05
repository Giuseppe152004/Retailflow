const { Categoria } = require('../models');

class CategoriaRepository {
  async findAll() {
    return await Categoria.find({ activo: { $ne: false } });
  }

  async findById(id) {
    return await Categoria.findOne({ _id: id, activo: { $ne: false } });
  }

  async create(data) {
    const categoria = new Categoria(data);
    return await categoria.save();
  }

  async update(id, data) {
    return await Categoria.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  async delete(id) {
    // Hard delete
    return await Categoria.findByIdAndUpdate(id, { activo: false }, { new: true });
  }
}

module.exports = CategoriaRepository;
