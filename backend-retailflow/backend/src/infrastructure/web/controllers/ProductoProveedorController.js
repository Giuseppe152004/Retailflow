
const ApiResponse = require('../../../helpers/ApiResponse');

class ProductoProveedorController {
  constructor({ productoProveedorService }) {
    this.productoProveedorService = productoProveedorService;
  }
  getAll = async (req, res, next) => {
    try {
      const data = await this.productoProveedorService.getAll(req.query);
      return ApiResponse.success(res, data);
    } catch (error) { next(error); }
  }
  getById = async (req, res, next) => {
    try {
      return ApiResponse.notFound(res, 'Operación no soportada');
    } catch (error) { next(error); }
  }
  create = async (req, res, next) => {
    try {
      const data = await this.productoProveedorService.create(req.body);
      return ApiResponse.created(res, data, 'Relación creada');
    } catch (error) { next(error); }
  }
  update = async (req, res, next) => {
    return ApiResponse.notFound(res, 'Operación no soportada');
  }
  delete = async (req, res, next) => {
    try {
      const deleted = await this.productoProveedorService.delete(req.params.id);
      if (!deleted) return ApiResponse.notFound(res, 'Relación no encontrada');
      return ApiResponse.success(res, null, 'Relación eliminada');
    } catch (error) { next(error); }
  }
}
module.exports = ProductoProveedorController;
