const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const clienteSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre del cliente es obligatorio'],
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
    match: [/^\S+@\S+\.\S+$/, 'El correo debe tener un formato válido']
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
  collection: 'cliente',
  versionKey: false
});

// Hook para encriptar la contraseña antes de guardar
clienteSchema.pre('save', async function () {
  // Solo encriptar si la contraseña ha sido modificada (o es nueva)
  if (!this.isModified('contraseña')) {
    return;
  }
  const salt = await bcrypt.genSalt(10);
  this.contraseña = await bcrypt.hash(this.contraseña, salt);
});

// Método para comparar contraseñas
clienteSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.contraseña);
};

module.exports = mongoose.model('Cliente', clienteSchema);
