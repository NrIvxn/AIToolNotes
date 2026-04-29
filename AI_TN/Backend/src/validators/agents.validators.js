const { body } = require('express-validator');

exports.createAgentValidators = [
  body('name')
    .notEmpty().withMessage('El nombre es obligatorio')
    .isLength({ min: 2 }).withMessage('El nombre debe tener al menos 2 caracteres'),

  body('description')
    .optional()
    .isLength({ min: 10 }).withMessage('La descripción debe tener al menos 10 caracteres'),

  body('longDescription')
    .optional(),

  body('url')
    .optional()
    .isURL().withMessage('La URL no es válida'),

  body('categoryId')
    .notEmpty().withMessage('La categoría es obligatoria')
    .isInt().withMessage('categoryId debe ser un número'),

  body('pricing')
    .optional()
    .isIn(['free', 'freemium', 'paid', 'open_source'])
    .withMessage('El tipo de pricing no es válido')
];

exports.updateAgentValidators = [
  body('name')
    .optional()
    .isLength({ min: 2 }).withMessage('El nombre debe tener al menos 2 caracteres'),

  body('description')
    .optional()
    .isLength({ min: 10 }).withMessage('La descripción debe tener al menos 10 caracteres'),

  body('url')
    .optional()
    .isURL().withMessage('La URL no es válida'),

  body('categoryId')
    .optional()
    .isInt().withMessage('categoryId debe ser un número'),

  body('pricing')
    .optional()
    .isIn(['free', 'freemium', 'paid', 'open_source'])
    .withMessage('El tipo de pricing no es válido')
];
