
const ApiResponse = require('../../../helpers/ApiResponse');

class ResenaController {
  constructor({ resenaService }) {
    this.resenaService = resenaService;
  }
  getAll = async (req, res, next) => {
    try {
      const data = await this.resenaService.getAll(req.query);
      return ApiResponse.success(res, data);
    } catch (error) { next(error); }
  }
  getById = async (req, res, next) => {
    try {
      const data = await this.resenaService.getById(req.params.id);
      if (!data) return ApiResponse.notFound(res, 'Resena no encontrada');
      return ApiResponse.success(res, data);
    } catch (error) { next(error); }
  }
  create = async (req, res, next) => {
    try {
      const data = await this.resenaService.create(req.body);
      return ApiResponse.created(res, data, 'Resena creada');
    } catch (error) { next(error); }
  }
  update = async (req, res, next) => {
    return ApiResponse.notFound(res, 'Operación no soportada');
  }
  delete = async (req, res, next) => {
    try {
      const deleted = await this.resenaService.delete(req.params.id);
      if (!deleted) return ApiResponse.notFound(res, 'Resena no encontrada');
      return ApiResponse.success(res, null, 'Resena eliminada');
    } catch (error) { next(error); }
  }
}
module.exports = ResenaController;
