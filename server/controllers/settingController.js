const Setting = require('../models/Setting');

exports.getSettings = async (req, res) => {
  try {
    let settings = await Setting.findOne();
    if (!settings) {
      settings = await Setting.create({}); // ایجاد پیش‌فرض
    }
    // حذف اطلاعات حساس پرداخت برای کاربران عادی
    const safeSettings = settings.toObject();
    if (req.user?.role !== 'admin') {
      delete safeSettings.paymentGateways;
    }
    res.json(safeSettings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateSettings = async (req, res) => {
  try {
    const settings = await Setting.findOneAndUpdate({}, req.body, { upsert: true, new: true });
    res.json(settings);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};