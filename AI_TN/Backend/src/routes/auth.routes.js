const router = require('express').Router();
const controller = require('../controllers/auth.controller');
const { registerValidators, loginValidators } = require('../validators/auth.validators');
const { authMiddleware } = require('../middleware/auth.middleware');
const { validate } = require('../middleware/validate.middleware');

router.post('/register', registerValidators, validate, controller.register);
router.post('/login', loginValidators, validate, controller.login);
router.get('/me', authMiddleware, controller.me);

module.exports = router;
