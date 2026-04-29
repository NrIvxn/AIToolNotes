const { body } = require('express-validator');

exports.createToolValidators = [
  body('name')
    .notEmpty().withMessage('El nombre es obligatorio')
    .isLength({ min: 3, max: 150 }).withMessage('El nombre debe tener entre 3 y 150 caracteres')
    .trim(),
  body('description')
    .optional()
    .isLength({ max: 2000 }).withMessage('La descripción no puede superar 2000 caracteres'),
  body('url')
    .optional()
    .isURL().withMessage('La URL no es válida'),
  body('categoryId')
    .isInt({ min: 1 }).withMessage('La categoría es obligatoria'),
  body('pricing')
    .optional()
    .isIn(['free','freemium','paid','open_source']).withMessage('Pricing no válido'),
];

exports.updateToolValidators = [
  body('name')
    .optional()
    .isLength({ min: 3, max: 150 }).withMessage('El nombre debe tener entre 3 y 150 caracteres'),
  body('description')
    .optional()
    .isLength({ max: 2000 }),
  body('url')
    .optional()
    .isURL().withMessage('La URL no es válida'),
  body('pricing')
    .optional()
    .isIn(['free','freemium','paid','open_source']),
];
