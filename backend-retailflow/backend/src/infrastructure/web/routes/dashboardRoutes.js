const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../../../middleware/authMiddleware');
const DashboardController = require('../controllers/DashboardController');

const dashboardController = new DashboardController();

// Todas las rutas del dashboard están protegidas
router.use(authMiddleware);

router.get('/stats', dashboardController.getStats.bind(dashboardController));
router.get('/chart', dashboardController.getWeeklyChart.bind(dashboardController));

module.exports = router;
