// server/seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/glass_store';

async function seed() {
  await mongoose.connect(MONGO_URI);
  
  const existing = await User.findOne({ email: 'admin@glass.com' });
  if (existing) {
    console.log('Admin already exists');
    process.exit(0);
  }

  const hashedPassword = await bcrypt.hash('Admin1234', 10);
  await User.create({
    name: 'Admin',
    email: 'admin@glass.com',
    password: hashedPassword,
    role: 'admin',
    phone: '09120000000'
  });

  console.log('Admin user created: admin@glass.com / Admin1234');
  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});