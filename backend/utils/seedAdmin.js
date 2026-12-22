const dotenv = require('dotenv');
const mongoose = require('mongoose');
const User = require('../models/User');

dotenv.config();

/**
 * Seeds a default Admin account if one does not already exist.
 * Run manually with: node utils/seedAdmin.js
 */
const seedAdmin = async () => {
  try {
    if (!process.env.MONGO_URI) {
      console.error(
        'Failed to seed admin: MONGO_URI is missing. Create backend/.env with your MongoDB Atlas connection string first.'
      );
      process.exit(1);
    }

    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminEmail || !adminPassword) {
      console.error(
        'Admin seeding requires ADMIN_EMAIL and ADMIN_PASSWORD environment variables.'
      );
      process.exit(1);
    }

    await mongoose.connect(process.env.MONGO_URI);

    const existing = await User.findOne({ email: adminEmail.toLowerCase().trim() });
    if (existing) {
      console.log('Admin account already exists.');
      process.exit(0);
    }

    await User.create({
      name: 'FoodBridge Admin',
      email: adminEmail.toLowerCase().trim(),
      password: adminPassword,
      phone: '9999999999',
      address: 'FoodBridge HQ',
      role: 'admin',
    });

    console.log('Admin user created successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Failed to seed admin:', error.message);
    process.exit(1);
  }
};

seedAdmin();
