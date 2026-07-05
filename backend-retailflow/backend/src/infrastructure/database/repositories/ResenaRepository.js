const { Resena } = require('../models');

class ResenaRepository {
  async findAll(filters = {}) {
    return await Resena.find(filters).populate('id_cliente').populate('id_producto');
  }

  async findById(id) {
    return await Resena.findById(id).populate('id_cliente').populate('id_producto');
  }

  async create(data) {
    const resena = new Resena(data);
    return await resena.save();
  }

  async delete(id) {
    return await Resena.findByIdAndDelete(id);
  }
}

module.exports = ResenaRepository;
