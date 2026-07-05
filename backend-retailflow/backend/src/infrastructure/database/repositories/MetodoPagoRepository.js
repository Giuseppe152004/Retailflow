const { MetodoPago } = require('../models');

class MetodoPagoRepository {
  async findAll() {
    return await MetodoPago.find();
  }

  async findById(id) {
    return await MetodoPago.findById(id);
  }

  async create(data) {
    const metodo = new MetodoPago(data);
    return await metodo.save();
  }

  async update(id, data) {
    return await MetodoPago.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  async delete(id) {
    return await MetodoPago.findByIdAndDelete(id);
  }
}

module.exports = MetodoPagoRepository;
