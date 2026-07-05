const { Router } = require('express');
const container = require('../../../container');
const productoProveedorController = container.resolve('productoProveedorController');

const router = Router();
router.get('/', productoProveedorController.getAll);
router.post('/', productoProveedorController.create);
router.delete('/:id', productoProveedorController.delete);

module.exports = router;
