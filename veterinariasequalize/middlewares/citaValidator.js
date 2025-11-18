const { body, validationResult } = require('express-validator');

const citaValidationRules = () => {
  return [
    body('id_cliente')
      .exists()
      .withMessage('El campo id_cliente es requerido.')
      .isInt({ min: 1 })
      .withMessage('El ID del cliente debe ser un número entero positivo.'),
    
    body('id_mascota')
      .exists()
      .withMessage('El campo id_mascota es requerido.')
      .isInt({ min: 1 })
      .withMessage('El ID de la mascota debe ser un número entero positivo.'),
    
    body('id_veterinario')
      .exists()
      .withMessage('El campo id_veterinario es requerido.')
      .isInt({ min: 1 })
      .withMessage('El ID del veterinario debe ser un número entero positivo.'),
    
    body('fecha')
      .exists()
      .withMessage('El campo fecha es requerido.')
      .isISO8601()
      .withMessage('La fecha debe tener el formato AAAA-MM-DD.'),
    
    body('hora')
      .exists()
      .withMessage('El campo hora es requerido.')
      .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
      .withMessage('La hora debe tener el formato HH:MM (24 horas).'),
    
    body('motivo')
      .exists()
      .withMessage('El campo motivo es requerido.')
      .trim()
      .isLength({ min: 3, max: 255 })
      .withMessage('El motivo debe tener entre 3 y 255 caracteres.'),
    
    body('urgencia')
      .optional()
      .isIn(['BAJA', 'MEDIA', 'ALTA', 'CRITICA'])
      .withMessage('La urgencia debe ser BAJA, MEDIA, ALTA o CRITICA.'),
    
    body('observaciones')
      .optional()
      .isLength({ max: 500 })
      .withMessage('Las observaciones no pueden exceder los 500 caracteres.'),
    
    body('estado')
      .optional()
      .isIn(['PROGRAMADA', 'CONFIRMADA', 'EN_CURSO', 'COMPLETADA', 'CANCELADA'])
      .withMessage('El estado debe ser PROGRAMADA, CONFIRMADA, EN_CURSO, COMPLETADA o CANCELADA.'),
    
    body('id_sucursal')
      .optional()
      .isInt({ min: 1 })
      .withMessage('El ID de la sucursal debe ser un número entero positivo.')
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
  citaValidationRules,
  validate,
};




