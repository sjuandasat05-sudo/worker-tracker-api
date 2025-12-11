const express = require('express');
const router = express.Router();

// Ejemplo de rutas de productos
router.get('/', (req, res) => {
  res.json({ mensaje: 'Lista de productos' });
});

router.post('/', (req, res) => {
  const { nombre, precio } = req.body;
  res.status(201).json({ mensaje: 'Producto creado', nombre, precio });
});

router.put('/:id', (req, res) => {
  const { id } = req.params;
  res.json({ mensaje: `Producto ${id} actualizado`, datos: req.body });
});

router.delete('/:id', (req, res) => {
  const { id } = req.params;
  res.json({ mensaje: `Producto ${id} eliminado` });
});

module.exports = router;
