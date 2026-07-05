const { Cliente, Venta, DetalleVenta, Producto } = require('../../database/models');
const ApiResponse = require('../../../helpers/ApiResponse');

class ClienteController {
  constructor({ clienteService }) {
    this.clienteService = clienteService;
  }
  getAll = async (req, res, next) => {
    try {
      const data = await this.clienteService.getAll(req.query);
      return ApiResponse.success(res, data);
    } catch (error) { next(error); }
  }

  getAnalytics = async (req, res, next) => {
    try {
      const clientes = await Cliente.find().lean();
      for (let cli of clientes) {
        let totalGastado = 0;
        let productosComprados = [];
        
        const ventas = await Venta.find({ id_cliente: cli._id });
        for (let v of ventas) {
          const detalles = await DetalleVenta.find({ id_venta: v._id }).populate('id_producto');
          for (let d of detalles) {
            totalGastado += (d.cantidad * d.precio_unitario);
            if (d.id_producto && d.id_producto.nombre) {
               productosComprados.push(`${d.cantidad}x ${d.id_producto.nombre}`);
            }
          }
        }
        
        cli.totalGastado = totalGastado;
        cli.productos = productosComprados;
      }
      return ApiResponse.success(res, clientes);
    } catch (error) { next(error); }
  }
  getById = async (req, res, next) => {
    try {
      const data = await this.clienteService.getById(req.params.id);
      if (!data) return ApiResponse.notFound(res, 'Cliente no encontrado');
      return ApiResponse.success(res, data);
    } catch (error) { next(error); }
  }
  create = async (req, res, next) => {
    try {
      const data = await this.clienteService.create(req.body);
      return ApiResponse.created(res, data, 'Cliente creado');
    } catch (error) { next(error); }
  }
  update = async (req, res, next) => {
    try {
      const data = await this.clienteService.update(req.params.id, req.body);
      if (!data) return ApiResponse.notFound(res, 'Cliente no encontrado');
      return ApiResponse.success(res, data, 'Cliente actualizado');
    } catch (error) { next(error); }
  }
  delete = async (req, res, next) => {
    try {
      const deleted = await this.clienteService.delete(req.params.id);
      if (!deleted) return ApiResponse.notFound(res, 'Cliente no encontrado');
      return ApiResponse.success(res, null, 'Cliente eliminado');
    } catch (error) { next(error); }
  }
}
module.exports = ClienteController;
