const express = require('express');
const {
  getAdminDashboard,
  getAllUsers,
  getAllDonations,
  deleteUser,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

// All routes in this file require an authenticated Admin user
router.use(protect, authorize('admin'));

router.get('/dashboard', getAdminDashboard);
router.get('/users', getAllUsers);
router.get('/donations', getAllDonations);
router.delete('/users/:id', deleteUser);

module.exports = router;
