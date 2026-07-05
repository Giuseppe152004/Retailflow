const mongoose = require('mongoose');

const productoProveedorSchema = new mongoose.Schema({
  id_producto: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Producto',
    required: [true, 'El id_producto es obligatorio']
  },
  id_proveedor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Proveedor',
    required: [true, 'El id_proveedor es obligatorio']
  }
}, {
  timestamps: false,
  collection: 'producto_proveedor',
  versionKey: false
});

module.exports = mongoose.model('ProductoProveedor', productoProveedorSchema);
