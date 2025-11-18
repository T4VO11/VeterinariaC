const { body, validationResult } = require('express-validator');

const clienteValidationRules = () => {
  return [
    body('nombre')
      .exists().withMessage('El campo nombre es requerido.')
      .trim().isLength({ min: 3 }).withMessage('El nombre debe tener al menos 3 caracteres.'),
    
    body('email')
      .optional()
      .isEmail().withMessage('Debe ser un correo electrónico válido.'),
      
    body('telefono')
      .optional()
      .trim().isLength({ min: 7 }).withMessage('El teléfono debe tener al menos 7 dígitos.')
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
  clienteValidationRules,
  validate,
};



