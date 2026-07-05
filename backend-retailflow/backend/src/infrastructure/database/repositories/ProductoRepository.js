const { Producto } = require('../models');

class ProductoRepository {
  async findAll(filters = {}) {
    return await Producto.find({ ...filters, activo: { $ne: false } }).populate('id_categoria');
  }

  async findById(id) {
    return await Producto.findOne({ _id: id, activo: { $ne: false } }).populate('id_categoria');
  }

  async create(data) {
    const producto = new Producto(data);
    return await producto.save();
  }

  async update(id, data) {
    return await Producto.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  async delete(id) {
    return await Producto.findByIdAndUpdate(id, { activo: false }, { new: true });
  }
}

module.exports = ProductoRepository;
