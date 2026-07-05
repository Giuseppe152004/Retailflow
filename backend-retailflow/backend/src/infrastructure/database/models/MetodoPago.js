const mongoose = require('mongoose');

const metodoPagoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre del método de pago es obligatorio'],
    trim: true,
  }
}, {
  timestamps: false,
  collection: 'metodos_pago',
  versionKey: false
});

module.exports = mongoose.model('MetodoPago', metodoPagoSchema);
