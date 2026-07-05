const { Proveedor } = require('../models');

class ProveedorRepository {
  async findAll() {
    return await Proveedor.find({ activo: { $ne: false } });
  }

  async findById(id) {
    return await Proveedor.findOne({ _id: id, activo: { $ne: false } });
  }

  async create(data) {
    const prov = new Proveedor(data);
    return await prov.save();
  }

  async update(id, data) {
    return await Proveedor.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  async delete(id) {
    return await Proveedor.findByIdAndUpdate(id, { activo: false }, { new: true });
  }
}

module.exports = ProveedorRepository;
