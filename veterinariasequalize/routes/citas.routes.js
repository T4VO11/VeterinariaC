const express = require('express');
const router = express.Router();

const { index, show, store, update, destroy } = require('../controllers/citas.controller.js');
const { body, validationResult } = require('express-validator');

const validarCita = [
  body('cliente').notEmpty().withMessage('El cliente es obligatorio.').isInt().withMessage('El cliente debe ser numérico.'),
  body('mascota').notEmpty().withMessage('La mascota es obligatoria.').isInt().withMessage('La mascota debe ser numérica.'),
  body('veterinario').notEmpty().withMessage('El veterinario es obligatorio.').isInt().withMessage('El veterinario debe ser numérico.'),
  
  body('id_sucursal').optional().isInt().withMessage('El id_sucursal debe ser numérico.'),
  
  body('fecha').isISO8601().withMessage('La fecha debe tener formato válido (YYYY-MM-DD).'),
  
  body('hora').matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?$/).withMessage('La hora debe tener el formato HH:MM.'),

  body('motivo').trim().isLength({ min: 5 }).withMessage('El motivo es obligatorio y debe tener al menos 5 caracteres.'),

  body('estado').optional().isIn(['Pendiente', 'Atendida', 'Cancelada']).withMessage('El estado no es válido.'),

  (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
      return res.status(422).json({ errores: errores.array() });
    }
    next();
  }
];


router.get('/', index);
router.get('/:id', show);
router.delete('/:id', destroy);

router.post('/', validarCita, store);
router.put('/:id', validarCita, update);

module.exports = router;