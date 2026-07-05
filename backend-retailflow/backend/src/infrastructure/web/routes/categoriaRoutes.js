const { Router } = require('express');
const container = require('../../../container');
const categoriaController = container.resolve('categoriaController');

const router = Router();
router.get('/', categoriaController.getAll);
router.get('/:id', categoriaController.getById);
router.post('/', categoriaController.create);
router.put('/:id', categoriaController.update);
router.delete('/:id', categoriaController.delete);

module.exports = router;
