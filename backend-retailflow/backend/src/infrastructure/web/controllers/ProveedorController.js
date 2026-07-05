const { Proveedor, ProductoProveedor, Producto } = require('../../database/models');
const ApiResponse = require('../../../helpers/ApiResponse');

class ProveedorController {
  constructor({ proveedorService }) {
    this.proveedorService = proveedorService;
  }
  getAll = async (req, res, next) => {
    try {
      const data = await this.proveedorService.getAll(req.query);
      return ApiResponse.success(res, data);
    } catch (error) { next(error); }
  }

  getWithProducts = async (req, res, next) => {
    try {
      const proveedores = await Proveedor.find().lean();
      for (let prov of proveedores) {
        const prodProvs = await ProductoProveedor.find({ id_proveedor: prov._id }).populate('id_producto');
        prov.productos = prodProvs.map(pp => pp.id_producto ? pp.id_producto.nombre : 'Producto Desconocido');
      }
      return ApiResponse.success(res, proveedores);
    } catch (error) { next(error); }
  }
  getById = async (req, res, next) => {
    try {
      const data = await this.proveedorService.getById(req.params.id);
      if (!data) return ApiResponse.notFound(res, 'Proveedor no encontrado');
      return ApiResponse.success(res, data);
    } catch (error) { next(error); }
  }
  create = async (req, res, next) => {
    try {
      const data = await this.proveedorService.create(req.body);
      return ApiResponse.created(res, data, 'Proveedor creado');
    } catch (error) { next(error); }
  }
  update = async (req, res, next) => {
    try {
      const data = await this.proveedorService.update(req.params.id, req.body);
      if (!data) return ApiResponse.notFound(res, 'Proveedor no encontrado');
      return ApiResponse.success(res, data, 'Proveedor actualizado');
    } catch (error) { next(error); }
  }
  delete = async (req, res, next) => {
    try {
      const deleted = await this.proveedorService.delete(req.params.id);
      if (!deleted) return ApiResponse.notFound(res, 'Proveedor no encontrado');
      return ApiResponse.success(res, null, 'Proveedor eliminado');
    } catch (error) { next(error); }
  }
}
module.exports = ProveedorController;
