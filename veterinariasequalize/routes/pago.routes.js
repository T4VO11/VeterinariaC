const express = require('express');
const router = express.Router();
const pagoController = require('../controllers/pago.controller.js');
const { pagoValidationRules, validate } = require('../middlewares/pagoValidator.js');

router.get('/', pagoController.index);
router.get('/:id', pagoController.show);
router.delete('/:id', pagoController.destroy);

router.post('/', pagoValidationRules(), validate, pagoController.store);
router.put('/:id', pagoValidationRules(), validate, pagoController.update);

module.exports = router;