const router = require('express').Router();
const settingController = require('../controllers/settingController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

router.get('/', auth, settingController.getSettings); // احراز هویت لازم است تا تشخیص ادمین داده شود
router.put('/', auth, admin, settingController.updateSettings);

module.exports = router;