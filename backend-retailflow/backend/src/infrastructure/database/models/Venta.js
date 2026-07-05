const mongoose = require('mongoose');

const ventaSchema = new mongoose.Schema({
  id_cliente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Cliente',
    required: [true, 'El id_cliente es obligatorio']
  },
  id_empleado: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Empleado',
    required: false
  },
  id_metodo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'MetodoPago',
    required: [true, 'El id_metodo es obligatorio']
  },
  fecha_venta: {
    type: Date,
    required: true,
    default: Date.now
  }
}, {
  timestamps: false,
  collection: 'venta',
  versionKey: false
});

module.exports = mongoose.model('Venta', ventaSchema);
