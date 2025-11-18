const express = require('express');
const router = express.Router();
const mascotaController = require('../controllers/mascota.controller.js');

const createUploader = require('../Middlewares/multerConfig.js');
//Creamos un uploader específico para 'mascotas'
const uploadMascotas = createUploader('mascotas');

//Rutas CRUD
router.get('/', mascotaController.index);
router.get('/:id', mascotaController.show);
router.delete('/:id', mascotaController.destroy);

//Rutas con subida de archivos
router.post('/', uploadMascotas.uploadWithURL('imagenes', 3), mascotaController.store);
router.put('/:id', uploadMascotas.uploadWithURL('imagenes', 3), mascotaController.update);

//Rutas de Imágenes
router.get('/:id/imagenes', mascotaController.getImages);
router.post('/:id/imagenes', uploadMascotas.uploadWithURL('imagen', 1), mascotaController.uploadImage);
router.delete('/:id/imagenes/:filename', mascotaController.deleteImage);

module.exports = router;