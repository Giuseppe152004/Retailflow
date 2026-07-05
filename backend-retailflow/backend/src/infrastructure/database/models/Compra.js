const mongoose = require('mongoose');

const compraSchema = new mongoose.Schema({
  id_proveedor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Proveedor',
    required: [true, 'El id_proveedor es obligatorio']
  },
  fecha_compra: {
    type: Date,
    required: true,
    default: Date.now
  }
}, {
  timestamps: false,
  collection: 'compra',
  versionKey: false
});

module.exports = mongoose.model('Compra', compraSchema);
