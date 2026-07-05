
const ApiResponse = require('../../../helpers/ApiResponse');

class EmpleadoController {
  constructor({ empleadoService }) {
    this.empleadoService = empleadoService;
  }
  getAll = async (req, res, next) => {
    try {
      const data = await this.empleadoService.getAll(req.query);
      return ApiResponse.success(res, data);
    } catch (error) { next(error); }
  }
  getById = async (req, res, next) => {
    try {
      const data = await this.empleadoService.getById(req.params.id);
      if (!data) return ApiResponse.notFound(res, 'Empleado no encontrado');
      return ApiResponse.success(res, data);
    } catch (error) { next(error); }
  }
  create = async (req, res, next) => {
    try {
      const data = await this.empleadoService.create(req.body);
      return ApiResponse.created(res, data, 'Empleado creado');
    } catch (error) { next(error); }
  }
  update = async (req, res, next) => {
    try {
      const data = await this.empleadoService.update(req.params.id, req.body);
      if (!data) return ApiResponse.notFound(res, 'Empleado no encontrado');
      return ApiResponse.success(res, data, 'Empleado actualizado');
    } catch (error) { next(error); }
  }
  delete = async (req, res, next) => {
    try {
      const deleted = await this.empleadoService.delete(req.params.id);
      if (!deleted) return ApiResponse.notFound(res, 'Empleado no encontrado');
      return ApiResponse.success(res, null, 'Empleado eliminado');
    } catch (error) { next(error); }
  }
}
module.exports = EmpleadoController;
