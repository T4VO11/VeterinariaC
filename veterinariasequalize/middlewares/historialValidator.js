const { body, validationResult } = require('express-validator');

const historialValidationRules = () => {
  return [
    body('fecha').exists().withMessage('El campo fecha es requerido.'),
    body('motivo').exists().withMessage('El campo motivo es requerido.').trim().isLength({ min: 1 }).withMessage('El motivo es requerido.'),
    body('mascota').exists().withMessage('El campo mascota es requerido.').isInt().withMessage('El ID de la mascota debe ser un número entero.'),
    body('veterinario').exists().withMessage('El campo veterinario es requerido.').isInt().withMessage('El ID del veterinario debe ser un número entero.'),
    body('diagnostico').optional().isString().withMessage('El diagnóstico debe ser texto.'),
    body('tratamiento').optional().isString().withMessage('El tratamiento debe ser texto.')
  ];
};

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }
  const extractedErrors = [];
  errors.array().map(err => extractedErrors.push({ [err.path]: err.msg }));
  return res.status(422).json({ errors: extractedErrors });
};

module.exports = {
  historialValidationRules,
  validate,
};