const express = require('express');
const router = express.Router();

// Importar las rutas de usuarios
const usersRoutes = require('./users.routes');
router.use('/users', usersRoutes);

// Ruta que acepta query strings (ejemplo de productos)
router.get('/productos', (req, res) => {
  const { categoria, precio, ordenar } = req.query;

  res.json({
    filtros: {
      categoria: categoria || 'todas',
      precio: precio || 'cualquiera',
      ordenar: ordenar || 'nombre'
    },
    url: req.url
  });
});

module.exports = router;
