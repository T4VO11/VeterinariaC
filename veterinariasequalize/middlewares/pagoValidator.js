const { body, validationResult } = require('express-validator');

const pagoValidationRules = () => {
  return [
    body('metodo_pago')
      .exists().withMessage('El método de pago es requerido.')
      .isIn(['EFECTIVO', 'TARJETA', 'TRANSFERENCIA']).withMessage('Método de pago no válido.'),
    
    body('estado_pago')
      .optional() // Es opcional, si no viene, el modelo le pone 'PENDIENTE'
      .isIn(['PENDIENTE', 'PAGADO', 'CANCELADO']).withMessage('Estado de pago no válido.'),

    body('fecha')
      .exists().withMessage('La fecha es requerida.')
      .isISO8601().withMessage('La fecha debe tener el formato AAAA-MM-DD.'),

    body('total')
      .exists().withMessage('El total es requerido.')
      .isFloat({ gt: 0 }).withMessage('El total debe ser un número positivo.'),

    body('id_cliente')
      .exists().withMessage('El ID del cliente es requerido.')
      .isInt().withMessage('El ID del cliente debe ser un número entero.')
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
  pagoValidationRules,
  validate,
};