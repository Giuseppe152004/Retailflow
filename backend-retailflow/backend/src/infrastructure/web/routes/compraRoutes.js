const { Router } = require('express');
const container = require('../../../container');
const compraController = container.resolve('compraController');

const router = Router();
router.get('/', compraController.getAll);
router.get('/:id', compraController.getById);
router.post('/', compraController.procesar);

module.exports = router;
