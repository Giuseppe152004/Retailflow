const { Venta, Producto, DetalleVenta } = require('../../database/models');
const moment = require('moment');

class DashboardController {
  async getStats(req, res) {
    try {
      const today = moment().startOf('day');
      const tomorrow = moment(today).add(1, 'days');

      // 1. Pedidos Hoy
      const pedidosHoy = await Venta.countDocuments({
        fecha_venta: {
          $gte: today.toDate(),
          $lt: tomorrow.toDate()
        }
      });

      // 2. Ventas Hoy (Suma del total gastado hoy)
      const ventasHoyList = await Venta.find({
        fecha_venta: {
          $gte: today.toDate(),
          $lt: tomorrow.toDate()
        }
      });
      
      let totalVentasHoy = 0;
      for (let v of ventasHoyList) {
        const detalles = await DetalleVenta.find({ id_venta: v._id });
        for (let d of detalles) {
          totalVentasHoy += (d.cantidad * d.precio_unitario);
        }
      }

      // 3. Total Productos (tipos distintos, no suma de stock)
      const totalProductos = await Producto.countDocuments();

      res.status(200).json({
        success: true,
        data: {
          ventasHoy: totalVentasHoy,
          pedidosHoy,
          totalProductos
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  async getWeeklyChart(req, res) {
    try {
      const startOfWeek = moment().startOf('isoWeek'); // Lunes
      const chartData = [0, 0, 0, 0, 0, 0, 0]; // Lunes a Domingo

      const ventasSemana = await Venta.find({
        fecha_venta: {
          $gte: startOfWeek.toDate()
        }
      });

      for (let v of ventasSemana) {
        const dayIndex = moment(v.fecha_venta).isoWeekday() - 1; // 1 (Lun) -> 0, 7 (Dom) -> 6
        
        const detalles = await DetalleVenta.find({ id_venta: v._id });
        let total = 0;
        for (let d of detalles) {
          total += (d.cantidad * d.precio_unitario);
        }
        
        chartData[dayIndex] += total;
      }

      res.status(200).json({
        success: true,
        data: chartData
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = DashboardController;
