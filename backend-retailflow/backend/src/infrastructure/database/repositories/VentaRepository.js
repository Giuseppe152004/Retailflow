const mongoose = require('mongoose');
const Venta = require('../models/Venta');
const DetalleVenta = require('../models/DetalleVenta');
const Producto = require('../models/Producto');

class VentaRepository {
  async getAll() {
    return await Venta.find()
      .populate('id_cliente', 'nombre correo')
      .populate('id_empleado', 'nombre cargo')
      .populate('id_metodo', 'nombre')
      .sort({ fecha_venta: -1 });
  }

  async getById(id) {
    const venta = await Venta.findById(id)
      .populate('id_cliente', 'nombre correo telefono')
      .populate('id_empleado', 'nombre cargo')
      .populate('id_metodo', 'nombre');

    if (!venta) return null;

    const detalles = await DetalleVenta.find({ id_venta: id })
      .populate('id_producto', 'nombre precio');

    return {
      ...venta.toObject(),
      detalles: detalles.map((d) => ({
        _id: d._id,
        id_venta: d.id_venta,
        id_producto: d.id_producto?._id || d.id_producto,
        nombreProducto: d.id_producto?.nombre || null,
        cantidad: d.cantidad,
        precioUnitario: d.precio_unitario
      })),
    };
  }

  async procesarVenta(data) {
    // Aceptamos camelCase o snake_case
    const idCliente = data.idCliente || data.id_cliente;
    const idEmpleado = data.idEmpleado || data.id_empleado;
    const idMetodo = data.idMetodo || data.id_metodo;
    const items = data.items || data.detalles;

    if (!items || items.length === 0) {
      throw new Error('La venta debe contener al menos un item');
    }
    if (!idMetodo) {
      throw new Error('El método de pago (idMetodo) es requerido');
    }

    let session = null;
    let useTransaction = false; // Deshabilitado por defecto para MongoDB standalone (sin replica set)

    try {
      // Para habilitar transacciones en el futuro, asegúrate de que MongoDB esté configurado como Replica Set.
      // session = await mongoose.startSession();
      // session.startTransaction();
      // useTransaction = true;
    } catch (err) {
      console.warn('⚠️  MongoDB transactions not available. Running without transaction.');
      useTransaction = false;
      session = null;
    }

    try {
      const sessionOpts = useTransaction ? { session } : {};
      const validatedItems = [];

      for (const item of items) {
        const id_producto = item.idProducto || item.id_producto;

        if (!id_producto) throw new Error('Cada item debe tener un idProducto');
        if (!item.cantidad || item.cantidad <= 0) throw new Error('La cantidad debe ser mayor a 0');

        const producto = await Producto.findById(id_producto, null, sessionOpts);
        if (!producto) throw new Error(`Producto con ID ${id_producto} no encontrado`);
        if (producto.stock < item.cantidad) {
          throw new Error(`Stock insuficiente para '${producto.nombre}'. Disponible: ${producto.stock}, Solicitado: ${item.cantidad}`);
        }

        validatedItems.push({
          id_producto: producto._id,
          cantidad: item.cantidad,
          precio_unitario: producto.precio,
          nombreProducto: producto.nombre,
        });
      }

      const [venta] = await Venta.create([{
        id_cliente: idCliente || null,
        id_empleado: idEmpleado,
        id_metodo: idMetodo,
        fecha_venta: new Date()
      }], sessionOpts);

      const detalles = [];

      for (const item of validatedItems) {
        const [detalle] = await DetalleVenta.create([{
          id_venta: venta._id,
          id_producto: item.id_producto,
          cantidad: item.cantidad,
          precio_unitario: item.precio_unitario
        }], sessionOpts);

        // Disminuye el stock
        await Producto.findByIdAndUpdate(
          item.id_producto,
          { $inc: { stock: -item.cantidad } },
          sessionOpts
        );

        detalles.push({
          _id: detalle._id,
          id_producto: item.id_producto,
          nombreProducto: item.nombreProducto,
          cantidad: item.cantidad,
          precio_unitario: item.precio_unitario
        });
      }

      if (useTransaction) {
        await session.commitTransaction();
        session.endSession();
      }

      return {
        _id: venta._id,
        id_cliente: venta.id_cliente,
        id_empleado: venta.id_empleado,
        id_metodo: venta.id_metodo,
        fecha_venta: venta.fecha_venta,
        detalles,
      };
    } catch (error) {
      if (useTransaction && session) {
        await session.abortTransaction();
        session.endSession();
      }
      throw error;
    }
  }
}

module.exports = VentaRepository;
