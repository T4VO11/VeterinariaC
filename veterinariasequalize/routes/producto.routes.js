const express = require('express');
const router = express.Router();
const productoController = require('../controllers/producto.controller.js');
const { productoValidationRules, validate } = require('../middlewares/productoValidator.js');

const createUploader = require('../Middlewares/multerConfig.js');
//Creamos un uploader específico para 'productos'
const uploadProductos = createUploader('productos');

//Rutas CRUD
router.get('/', productoController.index);
router.get('/:id', productoController.show);
router.delete('/:id', productoController.destroy);

//Rutas con validación y subida de archivos
router.post('/', uploadProductos.uploadWithURL('imagenes', 3), productoValidationRules(), validate, productoController.store);
router.put('/:id', uploadProductos.uploadWithURL('imagenes', 3), productoValidationRules(), validate, productoController.update);

//Rutas específicas para imágenes
router.get('/:id/imagenes', productoController.getImages);
router.post('/:id/imagenes', uploadProductos.uploadWithURL('imagen', 1), productoController.uploadImages);
router.delete('/:id/imagenes/:filename', productoController.deleteImage);

module.exports = router;