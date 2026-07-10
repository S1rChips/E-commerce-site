const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Admin credentials from .env
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@glass.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin1234';
const ADMIN_NAME = process.env.ADMIN_NAME || 'مدیر سایت';

exports.register = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    // بررسی که ایمیل ادمین نباشد
    if (email === ADMIN_EMAIL) {
      return res.status(400).json({ message: 'این ایمیل مجاز نیست' });
    }

    // بررسی تکراری نبودن ایمیل
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'این ایمیل قبلاً ثبت شده است' });
    }

    const user = new User({ name, email, password, phone });
    await user.save();

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.status(201).json({
      token,
      user: { id: user._id, name, email, role: user.role, phone: user.phone }
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Admin login from .env
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      const adminUser = {
        id: 'admin',
        name: ADMIN_NAME,
        email: ADMIN_EMAIL,
        role: 'admin'
      };
      const token = jwt.sign(
        { id: 'admin', role: 'admin' },
        process.env.JWT_SECRET,
        { expiresIn: '30d' }
      );
      return res.json({ token, user: adminUser });
    }

    // Normal user login from MongoDB
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(400).json({ message: 'ایمیل یا رمز عبور اشتباه است' });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMe = async (req, res) => {
  try {
    // If admin from .env
    if (req.user.id === 'admin' && req.user.role === 'admin') {
      return res.json({
        _id: 'admin',
        name: ADMIN_NAME,
        email: ADMIN_EMAIL,
        role: 'admin',
        phone: ''
      });
    }

    // Normal user from MongoDB
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ message: 'کاربر یافت نشد' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    // Admin can't update profile
    if (req.user.id === 'admin') {
      return res.status(400).json({ message: 'ادمین نمی‌تواند پروفایل را تغییر دهد' });
    }

    const { name, email, phone } = req.body;

    // Check if email is already taken by another user
    if (email) {
      const existing = await User.findOne({ email, _id: { $ne: req.user.id } });
      if (existing) {
        return res.status(400).json({ message: 'این ایمیل قبلاً استفاده شده است' });
      }
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, email, phone },
      { new: true }
    ).select('-password');

    if (!user) return res.status(404).json({ message: 'کاربر یافت نشد' });
    res.json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};