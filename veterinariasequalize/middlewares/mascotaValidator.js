const { body, validationResult } = require('express-validator');

const mascotaValidationRules = () => {
  return [
    body('nombre')
      .exists()
      .withMessage('El campo nombre es requerido.')
      .trim()
      .isLength({ min: 2, max: 50 })
      .withMessage('El nombre debe tener entre 2 y 50 caracteres.')
      .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/)
      .withMessage('El nombre solo puede contener letras y espacios.'),
    
    body('raza')
      .optional()
      .trim()
      .isLength({ max: 50 })
      .withMessage('La raza no puede exceder los 50 caracteres.'),
    
    body('especie')
      .optional()
      .trim()
      .isLength({ max: 30 })
      .withMessage('La especie no puede exceder los 30 caracteres.'),
    
    body('edad')
      .optional()
      .isInt({ min: 0, max: 50 })
      .withMessage('La edad debe ser un número entero entre 0 y 50.'),
    
    body('sexo')
      .optional()
      .isIn(['MACHO', 'HEMBRA'])
      .withMessage('El sexo debe ser MACHO o HEMBRA.'),
    
    body('id_cliente')
      .exists()
      .withMessage('El campo id_cliente es requerido.')
      .isInt({ min: 1 })
      .withMessage('El ID del cliente debe ser un número entero positivo.'),
    
    body('estado')
      .optional()
      .isIn(['ACTIVO', 'INACTIVO'])
      .withMessage('El estado debe ser ACTIVO o INACTIVO.')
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
  mascotaValidationRules,
  validate,
};




