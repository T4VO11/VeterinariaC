const express = require('express');
const router = express.Router();
const veterinarioController = require('../controllers/veterinario.controller.js');

const createUploader = require('../Middlewares/multerConfig.js');
//Creamos un uploader específico para 'veterinarios'
const uploadVeterinarios = createUploader('veterinarios');

//Rutas CRUD
router.get('/', veterinarioController.index);
router.get('/:id', veterinarioController.show);
router.delete('/:id', veterinarioController.destroy);

//Rutas con subida de archivos
router.post('/', uploadVeterinarios.uploadWithURL('imagenes', 3), veterinarioController.store);
router.put('/:id', uploadVeterinarios.uploadWithURL('imagenes', 3), veterinarioController.update);

//Rutas de Imágenes
router.get('/:id/imagenes', veterinarioController.getImages);
router.post('/:id/imagenes', uploadVeterinarios.uploadWithURL('imagen', 1), veterinarioController.uploadImage);
router.delete('/:id/imagenes/:filename', veterinarioController.deleteImage);

module.exports = router;