const mongoose = require('mongoose');

const proveedorSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre es obligatorio'],
    trim: true,
  },
  telefono: {
    type: String,
    required: false,
    trim: true,
  },
  correo: {
    type: String,
    required: [true, 'El correo es obligatorio'],
    unique: true,
    trim: true,
    lowercase: true,
  },
  contraseña: {
    type: String,
    required: [true, 'La contraseña es obligatoria']
  },
  activo: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: false,
  collection: 'proveedor',
  versionKey: false
});

module.exports = mongoose.model('Proveedor', proveedorSchema);
