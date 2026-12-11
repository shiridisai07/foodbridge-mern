const User = require('../models/User');
const Donation = require('../models/Donation');
const Request = require('../models/Request');

/**
 * @desc    Get platform-wide analytics for Admin Dashboard
 * @route   GET /api/admin/dashboard
 * @access  Private (Admin)
 */
const getAdminDashboard = async (req, res, next) => {
  try {
    const [
      totalUsers,
      totalDonors,
      totalReceivers,
      totalDonations,
      availableDonations,
      completedDonations,
      pendingRequests,
      categoryBreakdown,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: 'donor' }),
      User.countDocuments({ role: 'receiver' }),
      Donation.countDocuments(),
      Donation.countDocuments({ status: 'Available' }),
      Donation.countDocuments({ status: 'Completed' }),
      Request.countDocuments({ status: 'Pending' }),
      Donation.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalDonors,
        totalReceivers,
        totalDonations,
        availableDonations,
        completedDonations,
        pendingRequests,
      },
      categoryBreakdown,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all registered users
 * @route   GET /api/admin/users
 * @access  Private (Admin)
 */
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all donations for monitoring
 * @route   GET /api/admin/donations
 * @access  Private (Admin)
 */
const getAllDonations = async (req, res, next) => {
  try {
    const donations = await Donation.find()
      .populate('donor', 'name email phone')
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
 * @desc    Delete a user and clean up their associated records
 * @route   DELETE /api/admin/users/:id
 * @access  Private (Admin)
 */
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      res.status(404);
      return next(new Error('User not found.'));
    }

    if (user._id.toString() === req.user._id.toString()) {
      res.status(400);
      return next(new Error('Admin cannot delete their own account.'));
    }

    // Remove donations and requests associated with this user
    await Donation.deleteMany({ donor: user._id });
    await Request.deleteMany({
      $or: [{ receiver: user._id }, { donor: user._id }],
    });
    await user.deleteOne();

    res.status(200).json({
      success: true,
      message: 'User and associated records deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAdminDashboard,
  getAllUsers,
  getAllDonations,
  deleteUser,
};
