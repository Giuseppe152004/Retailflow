const { Router } = require('express');
const container = require('../../../container');
const metodoPagoController = container.resolve('metodoPagoController');

const router = Router();
router.get('/', metodoPagoController.getAll);
router.get('/:id', metodoPagoController.getById);
router.post('/', metodoPagoController.create);
router.put('/:id', metodoPagoController.update);
router.delete('/:id', metodoPagoController.delete);

module.exports = router;
