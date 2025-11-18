const express = require('express');
const router = express.Router();
const clienteController = require('../controllers/cliente.controller.js');
const createUploader = require('../Middlewares/multerConfig.js');
const { verificarCliente } = require('../middlewares/auth.js');

const { clienteValidationRules, validate } = require('../middlewares/clienteValidator.js');

const uploadClientes = createUploader('clientes');

//Rutas GET y DELETE
router.get('/', clienteController.index);
router.get('/mi-portal', verificarCliente, clienteController.miPortal); // Portal del cliente autenticado
router.get('/:id', clienteController.show);
router.delete('/:id', clienteController.destroy);

//APLICA LAS VALIDACIONES A LAS RUTAS POST y PUT ---
router.post('/', uploadClientes.uploadWithURL('imagenes', 3), clienteValidationRules(), validate, clienteController.store);
router.put('/:id', uploadClientes.uploadWithURL('imagenes', 3), clienteValidationRules(), validate, clienteController.update);

//Rutas de imágenes
router.get('/:id/imagenes', clienteController.getImages);
router.post('/:id/imagenes', uploadClientes.uploadWithURL('imagen', 1), clienteController.uploadImage);
router.delete('/:id/imagenes/:filename', clienteController.deleteImage);

module.exports = router;