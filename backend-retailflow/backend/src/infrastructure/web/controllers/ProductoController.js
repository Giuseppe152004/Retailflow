
const ApiResponse = require('../../../helpers/ApiResponse');

class ProductoController {
  constructor({ productoService }) {
    this.productoService = productoService;
  }
  getAll = async (req, res, next) => {
    try {
      const data = await this.productoService.getAll(req.query);
      return ApiResponse.success(res, data);
    } catch (error) { next(error); }
  }
  getById = async (req, res, next) => {
    try {
      const data = await this.productoService.getById(req.params.id);
      if (!data) return ApiResponse.notFound(res, 'Producto no encontrado');
      return ApiResponse.success(res, data);
    } catch (error) { next(error); }
  }
  create = async (req, res, next) => {
    try {
      const data = await this.productoService.create(req.body);
      return ApiResponse.created(res, data, 'Producto creado');
    } catch (error) { next(error); }
  }
  update = async (req, res, next) => {
    try {
      const data = await this.productoService.update(req.params.id, req.body);
      if (!data) return ApiResponse.notFound(res, 'Producto no encontrado');
      return ApiResponse.success(res, data, 'Producto actualizado');
    } catch (error) { next(error); }
  }
  delete = async (req, res, next) => {
    try {
      const deleted = await this.productoService.delete(req.params.id);
      if (!deleted) return ApiResponse.notFound(res, 'Producto no encontrado');
      return ApiResponse.success(res, null, 'Producto eliminado');
    } catch (error) { next(error); }
  }
}
module.exports = ProductoController;
