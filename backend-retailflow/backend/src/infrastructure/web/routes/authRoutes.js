const { Router } = require('express');
const container = require('../../../container');
const authController = container.resolve('authController');

const router = Router();
router.post('/register/cliente', authController.registerCliente);
router.post('/login/cliente', authController.loginCliente);
router.post('/login/empleado', authController.loginEmpleado);

module.exports = router;
