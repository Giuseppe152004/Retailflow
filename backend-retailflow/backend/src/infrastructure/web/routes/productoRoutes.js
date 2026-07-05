const { Router } = require('express');
const container = require('../../../container');
const productoController = container.resolve('productoController');

const router = Router();
router.get('/', productoController.getAll);
router.get('/:id', productoController.getById);
router.post('/', productoController.create);
router.put('/:id', productoController.update);
router.delete('/:id', productoController.delete);

module.exports = router;
