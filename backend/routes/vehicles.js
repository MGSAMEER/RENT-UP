const express = require('express');
const {
  getVehicles,
  getVehicle,
  checkAvailability,
  getNearbyVehicles,
  getPopularVehicles,
  createVehicle,
  updateVehicle,
  deleteVehicle,
  uploadVehicleImages,
  setPrimaryImage,
  toggleAvailability,
  toggleMaintenanceMode,
  addSpecialOffer,
  getVehicleAnalytics,
  getVehiclesByOwner,
  verifyVehicle
} = require('../controllers/vehicleController');

const { authenticate, authorize, isAdmin, optionalAuth } = require('../middleware/auth');
const { validateRequest } = require('../middleware/validator');

const router = express.Router();

// Public routes
router.get('/', optionalAuth, getVehicles);
router.get('/popular', getPopularVehicles);
router.get('/nearby', getNearbyVehicles);
router.get('/:id', optionalAuth, getVehicle);
router.get('/:id/availability', checkAvailability);

// Protected routes - require authentication
router.use(authenticate);

// Vehicle management routes
router.post('/', validateRequest('addVehicle'), createVehicle);
router.put('/:id', validateRequest('updateVehicle'), updateVehicle);
router.delete('/:id', deleteVehicle);

// Image management
router.post('/:id/images', uploadVehicleImages);
router.put('/:id/images/:imageId/primary', setPrimaryImage);

// Status management
router.patch('/:id/availability', toggleAvailability);
router.patch('/:id/maintenance', toggleMaintenanceMode);

// Offers and analytics
router.post('/:id/offers', addSpecialOffer);
router.get('/:id/analytics', getVehicleAnalytics);

// Owner specific routes
router.get('/owner/:ownerId?', getVehiclesByOwner);

// Admin only routes
router.patch('/:id/verify', isAdmin, verifyVehicle);

module.exports = router;
