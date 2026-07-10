const router = require('express').Router();
const orderController = require('../controllers/orderController');
const auth = require('../middleware/auth');

router.post('/', auth, orderController.createOrder);
router.get('/verify', orderController.verifyPayment); // callback inگاه
router.get('/my', auth, orderController.getUserOrders);

module.exports = router;