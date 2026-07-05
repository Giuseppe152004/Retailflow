
const ApiResponse = require('../../../helpers/ApiResponse');

class CompraController {
  constructor({ compraService }) {
    this.compraService = compraService;
  }
  getAll = async (req, res, next) => {
    try {
      const compras = await this.compraService.getAllCompras();
      return ApiResponse.success(res, compras);
    } catch (error) {
      next(error);
    }
  }
  getById = async (req, res, next) => {
    try {
      const compra = await this.compraService.getCompraById(req.params.id);
      if (!compra) return ApiResponse.notFound(res, 'Compra no encontrada');
      return ApiResponse.success(res, compra);
    } catch (error) {
      next(error);
    }
  }
  procesar = async (req, res, next) => {
    try {
      const compra = await this.compraService.procesarCompra(req.body);
      return ApiResponse.created(res, compra, 'Compra registrada y stock incrementado');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = CompraController;
