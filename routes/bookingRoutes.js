const express = require('express');
const bookingController = require('../controllers/bookingController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/my-bookings', authMiddleware.requireAuth, bookingController.getUserBookings);
router.get('/book/:roomId', authMiddleware.requireAuth, bookingController.showBookingForm);
router.post('/book/:roomId', authMiddleware.requireAuth, bookingController.createBooking);

module.exports = router;