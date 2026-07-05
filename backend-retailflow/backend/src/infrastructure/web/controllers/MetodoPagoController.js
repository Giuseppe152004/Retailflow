
const ApiResponse = require('../../../helpers/ApiResponse');

class MetodoPagoController {
  constructor({ metodoPagoService }) {
    this.metodoPagoService = metodoPagoService;
  }
  getAll = async (req, res, next) => {
    try {
      const data = await this.metodoPagoService.getAll(req.query);
      return ApiResponse.success(res, data);
    } catch (error) { next(error); }
  }
  getById = async (req, res, next) => {
    try {
      const data = await this.metodoPagoService.getById(req.params.id);
      if (!data) return ApiResponse.notFound(res, 'MetodoPago no encontrado');
      return ApiResponse.success(res, data);
    } catch (error) { next(error); }
  }
  create = async (req, res, next) => {
    try {
      const data = await this.metodoPagoService.create(req.body);
      return ApiResponse.created(res, data, 'MetodoPago creado');
    } catch (error) { next(error); }
  }
  update = async (req, res, next) => {
    try {
      const data = await this.metodoPagoService.update(req.params.id, req.body);
      if (!data) return ApiResponse.notFound(res, 'MetodoPago no encontrado');
      return ApiResponse.success(res, data, 'MetodoPago actualizado');
    } catch (error) { next(error); }
  }
  delete = async (req, res, next) => {
    try {
      const deleted = await this.metodoPagoService.delete(req.params.id);
      if (!deleted) return ApiResponse.notFound(res, 'MetodoPago no encontrado');
      return ApiResponse.success(res, null, 'MetodoPago eliminado');
    } catch (error) { next(error); }
  }
}
module.exports = MetodoPagoController;
