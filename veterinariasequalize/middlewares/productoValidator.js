const { body, validationResult } = require('express-validator');

const productoValidationRules = () => {
  return [
    body('nombre').exists().withMessage('El nombre es requerido.').trim().isLength({ min: 2 }).withMessage('El nombre debe tener al menos 2 caracteres.'),
    body('precio').exists().withMessage('El precio es requerido.').isNumeric().withMessage('El precio debe ser un número.').custom((value) => {
      const num = parseFloat(value);
      if (isNaN(num) || num <= 0) {
        throw new Error('El precio debe ser un número positivo.');
      }
      return true;
    }),
    body('stock').exists().withMessage('El stock es requerido.').isNumeric().withMessage('El stock debe ser un número.').custom((value) => {
      const num = parseInt(value);
      if (isNaN(num) || num < 0 || !Number.isInteger(parseFloat(value))) {
        throw new Error('El stock debe ser un número entero no negativo.');
      }
      return true;
    }),
    body('categoria').exists().withMessage('La categoría es requerida.').trim().isLength({ min: 1 }).withMessage('La categoría es requerida.'),
    body('estado').optional().isIn(['Activo', 'Inactivo']).withMessage('El estado no es válido.'),
    body('descripcion').optional().isString().withMessage('La descripción debe ser texto.')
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
  productoValidationRules,
  validate,
};