
const ApiResponse = require('../../../helpers/ApiResponse');

class CategoriaController {
  constructor({ categoriaService }) {
    this.categoriaService = categoriaService;
  }
  getAll = async (req, res, next) => {
    try {
      const data = await this.categoriaService.getAll(req.query);
      return ApiResponse.success(res, data);
    } catch (error) { next(error); }
  }
  getById = async (req, res, next) => {
    try {
      const data = await this.categoriaService.getById(req.params.id);
      if (!data) return ApiResponse.notFound(res, 'Categoria no encontrado');
      return ApiResponse.success(res, data);
    } catch (error) { next(error); }
  }
  create = async (req, res, next) => {
    try {
      const data = await this.categoriaService.create(req.body);
      return ApiResponse.created(res, data, 'Categoria creado');
    } catch (error) { next(error); }
  }
  update = async (req, res, next) => {
    try {
      const data = await this.categoriaService.update(req.params.id, req.body);
      if (!data) return ApiResponse.notFound(res, 'Categoria no encontrado');
      return ApiResponse.success(res, data, 'Categoria actualizado');
    } catch (error) { next(error); }
  }
  delete = async (req, res, next) => {
    try {
      const deleted = await this.categoriaService.delete(req.params.id);
      if (!deleted) return ApiResponse.notFound(res, 'Categoria no encontrado');
      return ApiResponse.success(res, null, 'Categoria eliminado');
    } catch (error) { next(error); }
  }
}
module.exports = CategoriaController;
