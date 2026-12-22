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

    await mongoose.connect(process.env.MONGO_URI);

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@foodbridge.org';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123';

    const existing = await User.findOne({ email: adminEmail });
    if (existing) {
      console.log(`Admin already exists: ${adminEmail}`);
      process.exit(0);
    }

    await User.create({
      name: 'FoodBridge Admin',
      email: adminEmail,
      password: adminPassword,
      phone: '9999999999',
      address: 'FoodBridge HQ',
      role: 'admin',
    });

    console.log(`Admin user created -> Email: ${adminEmail} | Password: ${adminPassword}`);
    process.exit(0);
  } catch (error) {
    console.error('Failed to seed admin:', error.message);
    process.exit(1);
  }
};

seedAdmin();
