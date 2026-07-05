const { Router } = require('express');
const container = require('../../../container');
const ventaController = container.resolve('ventaController');

const router = Router();
router.get('/detailed', ventaController.getAllDetailed);
router.get('/', ventaController.getAll);
router.get('/:id', ventaController.getById);
router.post('/', ventaController.procesar);

module.exports = router;
