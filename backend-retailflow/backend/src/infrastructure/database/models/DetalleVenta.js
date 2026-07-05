const mongoose = require('mongoose');

const detalleVentaSchema = new mongoose.Schema({
  id_venta: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Venta',
    required: [true, 'El id_venta es obligatorio']
  },
  id_producto: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Producto',
    required: [true, 'El id_producto es obligatorio']
  },
  cantidad: {
    type: Number,
    required: [true, 'La cantidad es obligatoria'],
    min: [1, 'La cantidad debe ser al menos 1']
  },
  precio_unitario: {
    type: mongoose.Schema.Types.Mixed,
    required: [true, 'El precio_unitario es obligatorio']
  }
}, {
  timestamps: false,
  collection: 'detalle_venta',
  versionKey: false
});

module.exports = mongoose.model('DetalleVenta', detalleVentaSchema);
