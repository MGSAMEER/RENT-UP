const express = require('express');
const { authenticate, isAdmin } = require('../middleware/auth');
const { validateRequest } = require('../middleware/validator');

const router = express.Router();

// Placeholder controller functions - will implement later
const getBookings = (req, res) => {
  res.json({ message: 'Get bookings - TODO' });
};

const getBooking = (req, res) => {
  res.json({ message: 'Get single booking - TODO' });
};

const createBooking = (req, res) => {
  res.json({ message: 'Create booking - TODO' });
};

const updateBooking = (req, res) => {
  res.json({ message: 'Update booking - TODO' });
};

const cancelBooking = (req, res) => {
  res.json({ message: 'Cancel booking - TODO' });
};

const extendBooking = (req, res) => {
  res.json({ message: 'Extend booking - TODO' });
};

const addReview = (req, res) => {
  res.json({ message: 'Add review - TODO' });
};

// All routes require authentication
router.use(authenticate);

// Booking routes
router.get('/', getBookings);
router.get('/:id', getBooking);
router.post('/', validateRequest('createBooking'), createBooking);
router.put('/:id', validateRequest('updateBooking'), updateBooking);
router.delete('/:id', cancelBooking);

// Booking actions
router.post('/:id/extend', extendBooking);
router.post('/:id/review', validateRequest('addReview'), addReview);

module.exports = router;
