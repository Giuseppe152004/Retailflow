const mongoose = require('mongoose');

const categoriaSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre de la categoría es obligatorio'],
    trim: true,
  },
  activo: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: false,
  collection: 'categoria',
  versionKey: false
});

module.exports = mongoose.model('Categoria', categoriaSchema);
