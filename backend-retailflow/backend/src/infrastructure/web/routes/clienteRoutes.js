const { Router } = require('express');
const container = require('../../../container');
const clienteController = container.resolve('clienteController');

const router = Router();
router.get('/analytics', clienteController.getAnalytics);
router.get('/', clienteController.getAll);
router.get('/:id', clienteController.getById);
router.post('/', clienteController.create);
router.put('/:id', clienteController.update);
router.delete('/:id', clienteController.delete);

module.exports = router;
