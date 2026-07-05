const mongoose = require('mongoose');

const productoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre del producto es obligatorio'],
    trim: true,
  },
  precio: {
    type: mongoose.Schema.Types.Mixed, // Puede venir como Number o Double (Mixed por la foto)
    required: [true, 'El precio es obligatorio'],
  },
  stock: {
    type: Number,
    required: [true, 'El stock es obligatorio'],
    min: [0, 'El stock no puede ser negativo'],
    default: 0
  },
  id_categoria: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Categoria',
    required: [true, 'El id_categoria es obligatorio']
  },
  activo: {
    type: Boolean,
    default: true
  },
  imagen: {
    type: String,
    default: null
  }
}, {
  timestamps: false,
  collection: 'producto',
  versionKey: false
});

module.exports = mongoose.model('Producto', productoSchema);
