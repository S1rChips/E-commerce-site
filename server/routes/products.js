const router = require('express').Router();
const productController = require('../controllers/productController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const upload = require('../middleware/upload');

router.get('/', productController.getAll);
router.get('/:id', productController.getById);
router.post('/', auth, admin, upload.array('images', 5), productController.create);
router.put('/:id', auth, admin, productController.update);
router.delete('/:id', auth, admin, productController.remove);

module.exports = router;