const { Empleado } = require('../models');

class EmpleadoRepository {
  async findAll() {
    return await Empleado.find({ activo: { $ne: false } });
  }

  async findById(id) {
    return await Empleado.findOne({ _id: id, activo: { $ne: false } });
  }

  async create(data) {
    const empleado = new Empleado(data);
    return await empleado.save();
  }

  async update(id, data) {
    return await Empleado.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  async delete(id) {
    return await Empleado.findByIdAndUpdate(id, { activo: false }, { new: true });
  }
}

module.exports = EmpleadoRepository;
