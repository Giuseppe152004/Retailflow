const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Minimal Empleado model mapping just for seeding
const empleadoSchema = new mongoose.Schema({
  nombre: String,
  cargo: String,
  telefono: String,
  correo: String,
  contraseña: String,
  activo: { type: Boolean, default: true }
}, { collection: 'empleado' });

// Hook just like the real one
empleadoSchema.pre('save', async function () {
  if (!this.isModified('contraseña')) return;
  const salt = await bcrypt.genSalt(10);
  this.contraseña = await bcrypt.hash(this.contraseña, salt);
});

const Empleado = mongoose.model('EmpleadoSeed', empleadoSchema);

async function seed() {
  try {
    await mongoose.connect('mongodb://localhost:27018/RETAILFLOW_DB');
    console.log('Connected to DB');

    // Create Employee 1
    const emp1 = new Empleado({
      nombre: 'Administrador Principal',
      cargo: 'Admin',
      telefono: '999999999',
      correo: 'admin@retailflow.com',
      contraseña: 'adminpassword'
    });
    
    // Create Employee 2
    const emp2 = new Empleado({
      nombre: 'Vendedor Cajero',
      cargo: 'Vendedor',
      telefono: '888888888',
      correo: 'vendedor@retailflow.com',
      contraseña: 'vendedorpassword'
    });

    await emp1.save();
    await emp2.save();

    console.log('--- EMPLEADOS CREADOS EXITOSAMENTE ---');
    console.log(`EMPLEADO 1`);
    console.log(`ID: ${emp1._id}`);
    console.log(`Contraseña: adminpassword`);
    console.log(`--------------------------------------`);
    console.log(`EMPLEADO 2`);
    console.log(`ID: ${emp2._id}`);
    console.log(`Contraseña: vendedorpassword`);
    console.log(`--------------------------------------`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding:', error);
    process.exit(1);
  }
}

seed();
