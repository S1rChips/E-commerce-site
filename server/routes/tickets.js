const router = require('express').Router();
const ticketController = require('../controllers/ticketController');
const auth = require('../middleware/auth');

router.post('/', auth, ticketController.create);
router.get('/my', auth, ticketController.getUserTickets);
router.post('/:id/message', auth, ticketController.addMessage);
router.put('/:id/close', auth, ticketController.closeTicket);

module.exports = router;