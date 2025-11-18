const { body, validationResult } = require('express-validator');

const veterinarioValidationRules = () => {
  return [
    body('nombre')
      .exists()
      .withMessage('El campo nombre es requerido.')
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage('El nombre debe tener entre 2 y 100 caracteres.')
      .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/)
      .withMessage('El nombre solo puede contener letras y espacios.'),
    
    body('especialidad')
      .optional()
      .trim()
      .isLength({ max: 100 })
      .withMessage('La especialidad no puede exceder los 100 caracteres.'),
    
    body('telefono')
      .optional()
      .isMobilePhone()
      .withMessage('Debe ser un número de teléfono válido.'),
    
    body('direccion')
      .optional()
      .isLength({ max: 255 })
      .withMessage('La dirección no puede exceder los 255 caracteres.'),
    
    body('email')
      .exists()
      .withMessage('El campo email es requerido.')
      .isEmail()
      .withMessage('Debe ser un correo electrónico válido.')
      .normalizeEmail(),
    
    body('usuario')
      .exists()
      .withMessage('El campo usuario es requerido.')
      .trim()
      .isLength({ min: 3, max: 50 })
      .withMessage('El usuario debe tener entre 3 y 50 caracteres.')
      .matches(/^[a-zA-Z0-9_]+$/)
      .withMessage('El usuario solo puede contener letras, números y guiones bajos.'),
    
    body('contrasena')
      .exists()
      .withMessage('El campo contrasena es requerido.')
      .isLength({ min: 6, max: 100 })
      .withMessage('La contraseña debe tener entre 6 y 100 caracteres.'),
    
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
  veterinarioValidationRules,
  validate,
};




