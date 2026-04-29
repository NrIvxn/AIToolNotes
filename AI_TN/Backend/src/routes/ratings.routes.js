const router = require('express').Router();
const controller = require('../controllers/ratings.controller');
const { authMiddleware } = require('../middleware/auth.middleware');
const { validate } = require('../middleware/validate.middleware');
const { body } = require('express-validator');

// Validación del rating
const ratingValidator = [
  body('rating')
    .notEmpty().withMessage('El rating es obligatorio')
    .isInt({ min: 0, max: 5 }).withMessage('El rating debe estar entre 0 y 5')
];

router.get('/:toolId', controller.getToolRatings);
router.get('/:toolId/me', authMiddleware, controller.getMyRating);
router.get('/:toolId/average', controller.getAverageRating);

router.post('/:toolId',
  authMiddleware,
  ratingValidator,
  validate,
  controller.rateTool
);

module.exports = router;
