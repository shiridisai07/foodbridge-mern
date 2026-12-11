const express = require('express');
const {
  createRequest,
  getMyRequests,
  getReceivedRequests,
  updateRequestStatus,
  cancelRequest,
} = require('../controllers/requestController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, authorize('receiver'), createRequest);
router.get('/my-requests', protect, authorize('receiver'), getMyRequests);
router.get('/received', protect, authorize('donor'), getReceivedRequests);
router.put('/:id/status', protect, authorize('donor'), updateRequestStatus);
router.delete('/:id', protect, authorize('receiver'), cancelRequest);

module.exports = router;
