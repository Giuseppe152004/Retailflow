const { ProductoProveedor } = require('../models');

class ProductoProveedorRepository {
  async findAll(filters = {}) {
    return await ProductoProveedor.find(filters).populate('id_producto').populate('id_proveedor');
  }

  async create(data) {
    const pp = new ProductoProveedor(data);
    return await pp.save();
  }

  async delete(id) {
    return await ProductoProveedor.findByIdAndDelete(id);
  }
}

module.exports = ProductoProveedorRepository;
