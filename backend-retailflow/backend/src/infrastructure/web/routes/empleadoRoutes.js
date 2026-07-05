const { Router } = require('express');
const container = require('../../../container');
const empleadoController = container.resolve('empleadoController');

const router = Router();
router.get('/', empleadoController.getAll);
router.get('/:id', empleadoController.getById);
router.post('/', empleadoController.create);
router.put('/:id', empleadoController.update);
router.delete('/:id', empleadoController.delete);

module.exports = router;
