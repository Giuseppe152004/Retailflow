const mongoose = require('mongoose');

const resenaSchema = new mongoose.Schema({
  id_cliente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Cliente',
    required: [true, 'El id_cliente es obligatorio']
  },
  id_producto: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Producto',
    required: [true, 'El id_producto es obligatorio']
  },
  calificacion: {
    type: Number,
    required: [true, 'La calificacion es obligatoria'],
    min: [1, 'La calificacion mínima es 1'],
    max: [5, 'La calificacion máxima es 5']
  },
  comentario: {
    type: String,
    required: false,
    trim: true,
  },
  fecha_publicacion: {
    type: Date,
    required: true,
    default: Date.now
  }
}, {
  timestamps: false,
  collection: 'reseña',
  versionKey: false
});

module.exports = mongoose.model('Reseña', resenaSchema);
