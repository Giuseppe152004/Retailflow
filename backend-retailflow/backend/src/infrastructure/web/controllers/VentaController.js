const { Venta, DetalleVenta } = require('../../database/models');
const ApiResponse = require('../../../helpers/ApiResponse');

class VentaController {
  constructor({ ventaService }) {
    this.ventaService = ventaService;
  }
  getAll = async (req, res, next) => {
    try {
      const ventas = await this.ventaService.getAllVentas();
      return ApiResponse.success(res, ventas);
    } catch (error) {
      next(error);
    }
  }

  getAllDetailed = async (req, res, next) => {
    try {
      const ventas = await Venta.find()
        .populate('id_cliente', 'nombre correo')
        .populate('id_empleado', 'nombre cargo')
        .populate('id_metodo', 'nombre')
        .sort({ fecha_venta: -1 })
        .lean();

      for (let v of ventas) {
        let total = 0;
        let cantidadItems = 0;
        const detalles = await DetalleVenta.find({ id_venta: v._id });
        for (let d of detalles) {
          total += (d.cantidad * d.precio_unitario);
          cantidadItems += d.cantidad;
        }
        v.totalGastado = total;
        v.cantidadItems = cantidadItems;
      }

      return ApiResponse.success(res, ventas);
    } catch (error) {
      next(error);
    }
  }
  getById = async (req, res, next) => {
    try {
      const venta = await this.ventaService.getVentaById(req.params.id);
      if (!venta) return ApiResponse.notFound(res, 'Venta no encontrada');
      return ApiResponse.success(res, venta);
    } catch (error) {
      next(error);
    }
  }
  procesar = async (req, res, next) => {
    try {
      const venta = await this.ventaService.procesarVenta(req.body);
      return ApiResponse.created(res, venta, 'Venta registrada atómicamente con éxito');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = VentaController;
