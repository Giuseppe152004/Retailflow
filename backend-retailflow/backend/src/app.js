require('dotenv').config();

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');

// Database connection
const connectDB = require('./config/database');

// Import routes (Hexagonal Infrastructure)
const productoRoutes = require('./infrastructure/web/routes/productoRoutes');
const categoriaRoutes = require('./infrastructure/web/routes/categoriaRoutes');
const clienteRoutes = require('./infrastructure/web/routes/clienteRoutes');
const ventaRoutes = require('./infrastructure/web/routes/ventaRoutes');
const empleadoRoutes = require('./infrastructure/web/routes/empleadoRoutes');
const metodoPagoRoutes = require('./infrastructure/web/routes/metodoPagoRoutes');
const proveedorRoutes = require('./infrastructure/web/routes/proveedorRoutes');
const compraRoutes = require('./infrastructure/web/routes/compraRoutes');
const resenaRoutes = require('./infrastructure/web/routes/resenaRoutes');
const productoProveedorRoutes = require('./infrastructure/web/routes/productoProveedorRoutes');
const authRoutes = require('./infrastructure/web/routes/authRoutes');
const dashboardRoutes = require('./infrastructure/web/routes/dashboardRoutes');

// Import middleware
const errorHandler = require('./middleware/errorHandler');
const ApiResponse = require('./helpers/ApiResponse');

// ── Initialize Express ──────────────────────────────────────
const app = express();
const PORT = process.env.PORT || 8080;

// ── Middleware ───────────────────────────────────────────────
app.use(cors());                          
app.use(express.json({ limit: '10mb' })); 
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));                    

// Serve frontend static files
app.use(express.static(path.join(__dirname, '../public')));

// ── Health Check ────────────────────────────────────────────
app.get('/health', (req, res) => {
  return ApiResponse.success(res, 'RetailFlow API is running (Hexagonal Arch)');
});

// ── API Routes (versioned under /api/v1) ────────────────────
app.use('/api/v1/productos', productoRoutes);
app.use('/api/v1/categorias', categoriaRoutes);
app.use('/api/v1/clientes', clienteRoutes);
app.use('/api/v1/ventas', ventaRoutes);
app.use('/api/v1/empleados', empleadoRoutes);
app.use('/api/v1/metodospago', metodoPagoRoutes);
app.use('/api/v1/proveedores', proveedorRoutes);
app.use('/api/v1/compras', compraRoutes);
app.use('/api/v1/resenas', resenaRoutes);
app.use('/api/v1/productoproveedor', productoProveedorRoutes);
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/dashboard', dashboardRoutes);

// ── 404 Handler ─────────────────────────────────────────────
app.use((req, res) => {
  return ApiResponse.notFound(res, `Ruta no encontrada: ${req.method} ${req.originalUrl}`);
});

// ── Global Error Handler ────────────────────────────────────
app.use(errorHandler);

// ── Database Connection & Server Start ──────────────────────
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`🚀 RetailFlow API running on http://localhost:${PORT}`);
      console.log(`📋 API Base URL: http://localhost:${PORT}/api/v1`);
      console.log(`❤️  Health Check: http://localhost:${PORT}/health`);
      console.log(`🔧 Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.error('❌ Unable to start server:', error.message);
    process.exit(1);
  }
};

startServer();

module.exports = app;
