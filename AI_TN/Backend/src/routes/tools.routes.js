const router = require('express').Router();
const controller = require('../controllers/tools.controller');
const { authMiddleware } = require('../middleware/auth.middleware');
const { createToolValidators, updateToolValidators } = require('../validators/tools.validators');

router.use(authMiddleware);

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', createToolValidators, controller.create);
router.put('/:id', updateToolValidators, controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
