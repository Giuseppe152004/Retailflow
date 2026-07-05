const { Router } = require('express');
const container = require('../../../container');
const resenaController = container.resolve('resenaController');

const router = Router();
router.get('/', resenaController.getAll);
router.get('/:id', resenaController.getById);
router.post('/', resenaController.create);
router.delete('/:id', resenaController.delete);

module.exports = router;
