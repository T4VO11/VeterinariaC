const express = require('express');
const router = express.Router();
const historialController = require('../controllers/historial.controller.js');
const { historialValidationRules, validate } = require('../middlewares/historialValidator.js');

//Rutas que no necesitan validación de body
router.get('/', historialController.index);
router.get('/:id', historialController.show);
router.delete('/:id', historialController.destroy);

//Rutas que sí se validan
router.post('/', historialValidationRules(), validate, historialController.store);
router.put('/:id', historialValidationRules(), validate, historialController.update);

module.exports = router;