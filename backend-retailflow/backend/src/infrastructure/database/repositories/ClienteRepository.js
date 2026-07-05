const { Cliente } = require('../models');

class ClienteRepository {
  async findAll() {
    return await Cliente.find({ activo: { $ne: false } });
  }

  async findById(id) {
    return await Cliente.findOne({ _id: id, activo: { $ne: false } });
  }

  async create(data) {
    const cliente = new Cliente(data);
    return await cliente.save();
  }

  async update(id, data) {
    return await Cliente.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  async delete(id) {
    return await Cliente.findByIdAndUpdate(id, { activo: false }, { new: true });
  }
}

module.exports = ClienteRepository;
