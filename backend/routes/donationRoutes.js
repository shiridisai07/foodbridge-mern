const express = require('express');
const {
  createDonation,
  getDonations,
  getMyDonations,
  getDonationById,
  updateDonation,
  deleteDonation,
} = require('../controllers/donationController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

// Specific routes must come before parameterized /:id routes
router.get('/my-donations', protect, authorize('donor'), getMyDonations);

router
  .route('/')
  .get(getDonations)
  .post(protect, authorize('donor'), createDonation);

router
  .route('/:id')
  .get(getDonationById)
  .put(protect, authorize('donor'), updateDonation)
  .delete(protect, authorize('donor', 'admin'), deleteDonation);

module.exports = router;
