const { Router } = require('express');
const container = require('../../../container');
const proveedorController = container.resolve('proveedorController');

const router = Router();
router.get('/analytics/with-products', proveedorController.getWithProducts);
router.get('/', proveedorController.getAll);
router.get('/:id', proveedorController.getById);
router.post('/', proveedorController.create);
router.put('/:id', proveedorController.update);
router.delete('/:id', proveedorController.delete);

module.exports = router;
