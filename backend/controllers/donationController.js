const Donation = require('../models/Donation');
const Request = require('../models/Request');

/**
 * Automatically marks any active donations whose expiryDate has passed as 'Expired'.
 */
const syncExpiredDonations = async () => {
  await Donation.updateMany(
    {
      status: { $in: ['Available', 'Requested'] },
      expiryDate: { $lt: new Date() },
    },
    { $set: { status: 'Expired' } }
  );
};

/**
 * @desc    Create a new food donation
 * @route   POST /api/donations
 * @access  Private (Donor)
 */
const createDonation = async (req, res, next) => {
  try {
    const {
      foodName,
      description,
      category,
      quantity,
      image,
      location,
      expiryDate,
      pickupTime,
    } = req.body;

    if (
      !foodName ||
      !description ||
      !category ||
      !quantity ||
      !location ||
      !expiryDate ||
      !pickupTime
    ) {
      res.status(400);
      return next(new Error('Please provide all required donation fields.'));
    }

    const parsedExpiry = new Date(expiryDate);
    if (Number.isNaN(parsedExpiry.getTime()) || parsedExpiry <= new Date()) {
      res.status(400);
      return next(new Error('Expiry date must be a valid future date/time.'));
    }

    const donationData = {
      donor: req.user._id,
      foodName: foodName.trim(),
      description: description.trim(),
      category,
      quantity: quantity.trim(),
      location: location.trim(),
      expiryDate: parsedExpiry,
      pickupTime: pickupTime.trim(),
      status: 'Available',
    };

    if (image && image.trim()) {
      donationData.image = image.trim();
    }

    const donation = await Donation.create(donationData);

    res.status(201).json({
      success: true,
      message: 'Food donation created successfully',
      donation,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all donations (with optional search, category, and status filters)
 * @route   GET /api/donations
 * @access  Public
 */
const getDonations = async (req, res, next) => {
  try {
    await syncExpiredDonations();

    const { search, category, status } = req.query;
    const filter = {};

    if (search && search.trim()) {
      filter.foodName = { $regex: search.trim(), $options: 'i' };
    }

    if (category && category !== 'All') {
      filter.category = category;
    }

    if (status && status !== 'All') {
      filter.status = status;
    }

    const donations = await Donation.find(filter)
      .populate('donor', 'name email phone address')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: donations.length,
      donations,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get logged-in donor's own donations
 * @route   GET /api/donations/my-donations
 * @access  Private (Donor)
 */
const getMyDonations = async (req, res, next) => {
  try {
    await syncExpiredDonations();

    const donations = await Donation.find({ donor: req.user._id }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: donations.length,
      donations,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single donation by ID
 * @route   GET /api/donations/:id
 * @access  Public
 */
const getDonationById = async (req, res, next) => {
  try {
    await syncExpiredDonations();

    const donation = await Donation.findById(req.params.id).populate(
      'donor',
      'name email phone address'
    );

    if (!donation) {
      res.status(404);
      return next(new Error('Donation not found.'));
    }

    res.status(200).json({
      success: true,
      donation,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a donation (Owner only)
 * @route   PUT /api/donations/:id
 * @access  Private (Donor)
 */
const updateDonation = async (req, res, next) => {
  try {
    const donation = await Donation.findById(req.params.id);

    if (!donation) {
      res.status(404);
      return next(new Error('Donation not found.'));
    }

    if (donation.donor.toString() !== req.user._id.toString()) {
      res.status(403);
      return next(new Error('You are not authorized to update this donation.'));
    }

    if (donation.status === 'Completed') {
      res.status(400);
      return next(new Error('Completed donations cannot be modified.'));
    }

    const allowedFields = [
      'foodName',
      'description',
      'category',
      'quantity',
      'image',
      'location',
      'expiryDate',
      'pickupTime',
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        donation[field] =
          typeof req.body[field] === 'string'
            ? req.body[field].trim()
            : req.body[field];
      }
    });

    const updatedDonation = await donation.save();

    res.status(200).json({
      success: true,
      message: 'Donation updated successfully',
      donation: updatedDonation,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a donation (Owner or Admin)
 * @route   DELETE /api/donations/:id
 * @access  Private (Donor owner or Admin)
 */
const deleteDonation = async (req, res, next) => {
  try {
    const donation = await Donation.findById(req.params.id);

    if (!donation) {
      res.status(404);
      return next(new Error('Donation not found.'));
    }

    const isOwner = donation.donor.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      res.status(403);
      return next(new Error('You are not authorized to delete this donation.'));
    }

    await Request.deleteMany({ donation: donation._id });
    await donation.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Donation deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createDonation,
  getDonations,
  getMyDonations,
  getDonationById,
  updateDonation,
  deleteDonation,
};
