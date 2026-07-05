const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const empleadoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre es obligatorio'],
    trim: true,
  },
  cargo: {
    type: String,
    required: [true, 'El cargo es obligatorio'],
    enum: ['Administrador', 'Cajero', 'Cajera'],
    trim: true,
  },
  fecha_registro: {
    type: Date,
    default: Date.now
  },
  ultimo_login: {
    type: Date,
    default: null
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
  collection: 'empleado',
  versionKey: false
});

// Hook para encriptar la contraseña antes de guardar
empleadoSchema.pre('save', async function () {
  if (!this.isModified('contraseña')) {
    return;
  }
  const salt = await bcrypt.genSalt(10);
  this.contraseña = await bcrypt.hash(this.contraseña, salt);
});

// Método para comparar contraseñas
empleadoSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.contraseña);
};

module.exports = mongoose.model('Empleado', empleadoSchema);
