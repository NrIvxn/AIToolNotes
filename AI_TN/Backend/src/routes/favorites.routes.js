const router = require('express').Router();
const controller = require('../controllers/favorites.controller');
const { authMiddleware } = require('../middleware/auth.middleware');

router.use(authMiddleware);

router.get('/', controller.getFavorites);
router.post('/toggle', controller.toggleFavorite);

module.exports = router;
