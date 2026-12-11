const mongoose = require('mongoose');

const DONATION_CATEGORIES = [
  'Cooked Food',
  'Raw Ingredients',
  'Packaged Food',
  'Bakery',
  'Beverages',
  'Fruits & Vegetables',
  'Other',
];

const DONATION_STATUSES = [
  'Available',
  'Requested',
  'Approved',
  'Completed',
  'Expired',
];

const donationSchema = new mongoose.Schema(
  {
    donor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Donor reference is required'],
    },
    foodName: {
      type: String,
      required: [true, 'Food name is required'],
      trim: true,
      maxlength: [100, 'Food name cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Food description is required'],
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    category: {
      type: String,
      required: [true, 'Food category is required'],
      enum: {
        values: DONATION_CATEGORIES,
        message: 'Invalid food category',
      },
    },
    quantity: {
      type: String,
      required: [true, 'Quantity is required'],
      trim: true,
    },
    image: {
      type: String,
      trim: true,
      default:
        'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    },
    location: {
      type: String,
      required: [true, 'Pickup location is required'],
      trim: true,
    },
    expiryDate: {
      type: Date,
      required: [true, 'Expiry date is required'],
    },
    pickupTime: {
      type: String,
      required: [true, 'Available pickup time is required'],
      trim: true,
    },
    status: {
      type: String,
      enum: {
        values: DONATION_STATUSES,
        message: 'Invalid donation status',
      },
      default: 'Available',
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: true },
  }
);

// Indexes for fast search, category filtering, and donor/status queries
donationSchema.index({ foodName: 'text', location: 'text' });
donationSchema.index({ category: 1, status: 1 });
donationSchema.index({ donor: 1, createdAt: -1 });
donationSchema.index({ expiryDate: 1 });

module.exports = mongoose.model('Donation', donationSchema);
module.exports.DONATION_CATEGORIES = DONATION_CATEGORIES;
module.exports.DONATION_STATUSES = DONATION_STATUSES;
