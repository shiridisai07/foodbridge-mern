const mongoose = require('mongoose');

const REQUEST_STATUSES = [
  'Pending',
  'Approved',
  'Rejected',
  'Cancelled',
  'Completed',
];

const requestSchema = new mongoose.Schema(
  {
    donation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Donation',
      required: [true, 'Donation reference is required'],
    },
    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Receiver reference is required'],
    },
    donor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Donor reference is required'],
    },
    message: {
      type: String,
      trim: true,
      maxlength: [500, 'Message cannot exceed 500 characters'],
      default: '',
    },
    status: {
      type: String,
      enum: {
        values: REQUEST_STATUSES,
        message: 'Invalid request status',
      },
      default: 'Pending',
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: true },
  }
);

// Indexes for fast lookups by receiver, donor, donation, and status
requestSchema.index({ donation: 1, receiver: 1 });
requestSchema.index({ receiver: 1, createdAt: -1 });
requestSchema.index({ donor: 1, status: 1, createdAt: -1 });

module.exports = mongoose.model('Request', requestSchema);
module.exports.REQUEST_STATUSES = REQUEST_STATUSES;
