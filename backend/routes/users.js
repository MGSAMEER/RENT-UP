const express = require('express');
const { authenticate, isAdmin } = require('../middleware/auth');
const { validateRequest } = require('../middleware/validator');

const router = express.Router();

// Placeholder controller functions - will implement later
const getUserProfile = (req, res) => {
  res.json({ message: 'Get user profile - TODO' });
};

const updateUserProfile = (req, res) => {
  res.json({ message: 'Update user profile - TODO' });
};

const uploadKYC = (req, res) => {
  res.json({ message: 'Upload KYC - TODO' });
};

const getUserBookings = (req, res) => {
  res.json({ message: 'Get user bookings - TODO' });
};

const getFavoriteVehicles = (req, res) => {
  res.json({ message: 'Get favorite vehicles - TODO' });
};

const addToFavorites = (req, res) => {
  res.json({ message: 'Add to favorites - TODO' });
};

const removeFromFavorites = (req, res) => {
  res.json({ message: 'Remove from favorites - TODO' });
};

// All routes require authentication
router.use(authenticate);

// Profile routes
router.get('/profile', getUserProfile);
router.put('/profile', validateRequest('updateProfile'), updateUserProfile);

// KYC routes
router.post('/kyc', validateRequest('addKyc'), uploadKYC);

// User bookings
router.get('/bookings', getUserBookings);

// Favorites
router.get('/favorites', getFavoriteVehicles);
router.post('/favorites/:vehicleId', addToFavorites);
router.delete('/favorites/:vehicleId', removeFromFavorites);

module.exports = router;
