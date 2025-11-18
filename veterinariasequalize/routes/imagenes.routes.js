// routes/imagenes.routes.js

const express = require('express');
const router = express.Router();
const imagenesController = require('../controllers/imagenes.controller.js');

// Ruta para servir una imagen específica
//GET /imagenes/clientes/imagen-12345.jpg
router.get('/:table/:filename', imagenesController.getImage);

// Ruta para obtener la lista de imágenes de toda una tabla/entidad
//GET /imagenes/mascotas
router.get('/:table', imagenesController.getTableImages);

// Ruta para obtener las imágenes asociadas a un ID específico
//GET /imagenes/clientes/15
router.get('/:table/:id', imagenesController.getRecordImages);

// Ruta para eliminar una imagen específica
//DELETE /imagenes/clientes/imagen-12345.jpg
router.delete('/:table/:filename', imagenesController.removeImage);

module.exports = router;