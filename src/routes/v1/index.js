const express = require('express');
const router = express.Router();

const usersRoutes = require('./users.routers');

router.use('/users',usersRoutes);

const express = require('express');
const app = express();

// Ruta que acepta query strings
app.get('/productos', (req, res) => {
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
