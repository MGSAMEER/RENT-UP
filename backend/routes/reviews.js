const express = require('express');
const { authenticate, isAdmin } = require('../middleware/auth');
const { validateRequest } = require('../middleware/validator');

const router = express.Router();

// Placeholder controller functions - will implement later
const getReviews = (req, res) => {
  res.json({ message: 'Get reviews - TODO' });
};

const getReview = (req, res) => {
  res.json({ message: 'Get single review - TODO' });
};

const createReview = (req, res) => {
  res.json({ message: 'Create review - TODO' });
};

const updateReview = (req, res) => {
  res.json({ message: 'Update review - TODO' });
};

const deleteReview = (req, res) => {
  res.json({ message: 'Delete review - TODO' });
};

const moderateReview = (req, res) => {
  res.json({ message: 'Moderate review - TODO' });
};

// Public routes
router.get('/', getReviews);
router.get('/:id', getReview);

// Protected routes
router.use(authenticate);

router.post('/', validateRequest('addReview'), createReview);
router.put('/:id', validateRequest('addReview'), updateReview);
router.delete('/:id', deleteReview);

// Admin routes
router.patch('/:id/moderate', isAdmin, moderateReview);

module.exports = router;
