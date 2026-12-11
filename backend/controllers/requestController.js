const Donation = require('../models/Donation');
const Request = require('../models/Request');

/**
 * @desc    Submit a food request for an available donation
 * @route   POST /api/requests
 * @access  Private (Receiver)
 */
const createRequest = async (req, res, next) => {
  try {
    const donationId = req.body.donationId || req.body.donation;
    const message = req.body.message ? req.body.message.trim() : '';

    if (!donationId) {
      res.status(400);
      return next(new Error('Donation ID is required.'));
    }

    const donation = await Donation.findById(donationId);
    if (!donation) {
      res.status(404);
      return next(new Error('Donation not found.'));
    }

    // Prevent requesting expired food
    if (
      donation.status === 'Expired' ||
      new Date(donation.expiryDate) <= new Date()
    ) {
      if (donation.status !== 'Expired') {
        donation.status = 'Expired';
        await donation.save();
      }
      res.status(400);
      return next(new Error('Cannot request expired food.'));
    }

    // Only Available or Requested donations can accept new requests
    if (!['Available', 'Requested'].includes(donation.status)) {
      res.status(400);
      return next(
        new Error(
          `This donation is currently '${donation.status}' and cannot be requested.`
        )
      );
    }

    // Prevent duplicate active requests by the same receiver
    const existingRequest = await Request.findOne({
      donation: donation._id,
      receiver: req.user._id,
      status: { $in: ['Pending', 'Approved'] },
    });

    if (existingRequest) {
      res.status(400);
      return next(new Error('You have already requested this donation.'));
    }

    const newRequest = await Request.create({
      donation: donation._id,
      receiver: req.user._id,
      donor: donation.donor,
      message,
      status: 'Pending',
    });

    if (donation.status === 'Available') {
      donation.status = 'Requested';
      await donation.save();
    }

    res.status(201).json({
      success: true,
      message: 'Food request submitted successfully',
      request: newRequest,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all requests submitted by the logged-in receiver
 * @route   GET /api/requests/my-requests
 * @access  Private (Receiver)
 */
const getMyRequests = async (req, res, next) => {
  try {
    const requests = await Request.find({ receiver: req.user._id })
      .populate(
        'donation',
        'foodName category quantity location expiryDate pickupTime status image'
      )
      .populate('donor', 'name email phone address')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: requests.length,
      requests,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all incoming requests for the logged-in donor's donations
 * @route   GET /api/requests/received
 * @access  Private (Donor)
 */
const getReceivedRequests = async (req, res, next) => {
  try {
    const requests = await Request.find({ donor: req.user._id })
      .populate('donation', 'foodName category quantity status expiryDate pickupTime')
      .populate('receiver', 'name email phone address')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: requests.length,
      requests,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update request status (Approve, Reject, or Complete)
 * @route   PUT /api/requests/:id/status
 * @access  Private (Donor)
 */
const updateRequestStatus = async (req, res, next) => {
  try {
    const { status: nextStatus } = req.body;
    const allowedTargetStatuses = ['Approved', 'Rejected', 'Completed'];

    if (!nextStatus || !allowedTargetStatuses.includes(nextStatus)) {
      res.status(400);
      return next(
        new Error("Status must be 'Approved', 'Rejected', or 'Completed'.")
      );
    }

    const foodRequest = await Request.findById(req.params.id);
    if (!foodRequest) {
      res.status(404);
      return next(new Error('Request not found.'));
    }

    if (foodRequest.donor.toString() !== req.user._id.toString()) {
      res.status(403);
      return next(new Error('You are not authorized to update this request.'));
    }

    const donation = await Donation.findById(foodRequest.donation);
    if (!donation) {
      res.status(404);
      return next(new Error('Associated donation not found.'));
    }

    // Strict state-transition validation
    const validTransitions = {
      Pending: ['Approved', 'Rejected'],
      Approved: ['Completed'],
    };

    const allowedNext = validTransitions[foodRequest.status] || [];
    if (!allowedNext.includes(nextStatus)) {
      res.status(400);
      return next(
        new Error(
          `Invalid status transition from '${foodRequest.status}' to '${nextStatus}'.`
        )
      );
    }

    if (nextStatus === 'Approved') {
      if (
        donation.status === 'Expired' ||
        new Date(donation.expiryDate) <= new Date()
      ) {
        donation.status = 'Expired';
        await donation.save();
        res.status(400);
        return next(new Error('Cannot approve a request for expired food.'));
      }

      if (['Approved', 'Completed'].includes(donation.status)) {
        res.status(400);
        return next(
          new Error(`Donation is already '${donation.status}'.`)
        );
      }

      foodRequest.status = 'Approved';
      await foodRequest.save();

      donation.status = 'Approved';
      await donation.save();

      // Auto-reject any other pending requests for the same donation
      await Request.updateMany(
        {
          donation: donation._id,
          _id: { $ne: foodRequest._id },
          status: 'Pending',
        },
        { $set: { status: 'Rejected' } }
      );
    } else if (nextStatus === 'Rejected') {
      foodRequest.status = 'Rejected';
      await foodRequest.save();

      const remainingPending = await Request.countDocuments({
        donation: donation._id,
        status: 'Pending',
      });

      if (remainingPending === 0 && donation.status === 'Requested') {
        donation.status = 'Available';
        await donation.save();
      }
    } else if (nextStatus === 'Completed') {
      foodRequest.status = 'Completed';
      await foodRequest.save();

      donation.status = 'Completed';
      await donation.save();
    }

    res.status(200).json({
      success: true,
      message: `Request marked as ${nextStatus}`,
      request: foodRequest,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Cancel/delete a pending request (Receiver owner only)
 * @route   DELETE /api/requests/:id
 * @access  Private (Receiver)
 */
const cancelRequest = async (req, res, next) => {
  try {
    const foodRequest = await Request.findById(req.params.id);

    if (!foodRequest) {
      res.status(404);
      return next(new Error('Request not found.'));
    }

    if (foodRequest.receiver.toString() !== req.user._id.toString()) {
      res.status(403);
      return next(new Error('You are not authorized to cancel this request.'));
    }

    if (foodRequest.status !== 'Pending') {
      res.status(400);
      return next(
        new Error('Only pending requests can be cancelled.')
      );
    }

    const donationId = foodRequest.donation;
    await foodRequest.deleteOne();

    // Revert donation back to Available if no other pending requests remain
    const remainingPending = await Request.countDocuments({
      donation: donationId,
      status: 'Pending',
    });

    if (remainingPending === 0) {
      await Donation.updateOne(
        { _id: donationId, status: 'Requested' },
        { $set: { status: 'Available' } }
      );
    }

    res.status(200).json({
      success: true,
      message: 'Request cancelled successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createRequest,
  getMyRequests,
  getReceivedRequests,
  updateRequestStatus,
  cancelRequest,
};
