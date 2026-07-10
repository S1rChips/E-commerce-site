const router = require('express').Router();
const adminController = require('../controllers/adminController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

router.get('/stats', auth, admin, adminController.getStats);
router.get('/orders', auth, admin, adminController.getAllOrders);
router.post('/orders', auth, admin, adminController.createOrderForUser);
router.put('/orders/:id', auth, admin, adminController.updateOrder);
router.get('/tickets', auth, admin, adminController.getAllTickets);
router.get('/users', auth, admin, adminController.getAllUsers);
router.put('/users/:id', auth, admin, adminController.updateUser);
router.delete('/users/:id', auth, admin, adminController.deleteUser);

module.exports = router;