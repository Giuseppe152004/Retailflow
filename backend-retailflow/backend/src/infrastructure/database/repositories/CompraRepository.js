const mongoose = require('mongoose');
const Compra = require('../models/Compra');
const DetalleCompra = require('../models/DetalleCompra');
const Producto = require('../models/Producto');

class CompraRepository {
  async getAll() {
    return await Compra.find()
      .populate('id_proveedor', 'nombre correo telefono')
      .sort({ fecha_compra: -1 });
  }

  async getById(id) {
    const compra = await Compra.findById(id)
      .populate('id_proveedor', 'nombre correo telefono');

    if (!compra) return null;

    const detalles = await DetalleCompra.find({ id_compra: id })
      .populate('id_producto', 'nombre precio');

    return {
      ...compra.toObject(),
      detalles: detalles.map((d) => ({
        _id: d._id,
        id_compra: d.id_compra,
        id_producto: d.id_producto?._id || d.id_producto,
        nombreProducto: d.id_producto?.nombre || null,
        cantidad: d.cantidad,
        precioUnitario: d.precio_unitario
      })),
    };
  }

  async procesarCompra(data) {
    const { idProveedor, items } = data;

    if (!items || items.length === 0) {
      throw new Error('La compra debe contener al menos un item');
    }
    if (!idProveedor) {
      throw new Error('idProveedor es requerido');
    }

    let session = null;
    let useTransaction = true;

    try {
      session = await mongoose.startSession();
      session.startTransaction();
    } catch (err) {
      console.warn('⚠️  MongoDB transactions not available. Running sin transaccion.');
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
        if (!item.precioUnitario || item.precioUnitario < 0) throw new Error('El precio unitario de compra es invalido');

        const producto = await Producto.findById(id_producto, null, sessionOpts);
        if (!producto) throw new Error(`Producto con ID ${id_producto} no encontrado`);

        validatedItems.push({
          id_producto: producto._id,
          cantidad: item.cantidad,
          precio_unitario: item.precioUnitario,
          nombreProducto: producto.nombre,
        });
      }

      const [compra] = await Compra.create([{
        id_proveedor: idProveedor,
        fecha_compra: new Date()
      }], sessionOpts);

      const detalles = [];

      for (const item of validatedItems) {
        const [detalle] = await DetalleCompra.create([{
          id_compra: compra._id,
          id_producto: item.id_producto,
          cantidad: item.cantidad,
          precio_unitario: item.precio_unitario
        }], sessionOpts);

        // Aumenta el stock en lugar de reducir
        await Producto.findByIdAndUpdate(
          item.id_producto,
          { $inc: { stock: item.cantidad } },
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
        _id: compra._id,
        id_proveedor: compra.id_proveedor,
        fecha_compra: compra.fecha_compra,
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

module.exports = CompraRepository;
