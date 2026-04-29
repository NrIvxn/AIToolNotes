const router = require('express').Router();
const controller = require('../controllers/categories.controller');
const { authMiddleware } = require('../middleware/auth.middleware');

router.use(authMiddleware);
router.get('/', controller.getAll);

module.exports = router;
