const express = require('express');
const router = express.Router();

// Importar las rutas de cada recurso
const productosRoutes = require('./productos.routes');

// Montar las rutas con sus prefijos
router.use('/productos', productosRoutes);

module.exports = router;
