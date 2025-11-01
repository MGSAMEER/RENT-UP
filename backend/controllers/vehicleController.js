const Vehicle = require('../models/Vehicle');
const Booking = require('../models/Booking');
const { asyncHandler } = require('../middleware/error');
const { AppError } = require('../middleware/error');

// @desc    Get all vehicles with search and filters
// @route   GET /api/vehicles
// @access  Public
exports.getVehicles = asyncHandler(async (req, res) => {
  const searchParams = {
    location: req.query.location ? JSON.parse(req.query.location) : null,
    pickupDate: req.query.pickupDate,
    dropoffDate: req.query.dropoffDate,
    vehicleType: req.query.vehicleType,
    priceRange: req.query.priceRange ? JSON.parse(req.query.priceRange) : null,
    brand: req.query.brand,
    fuelType: req.query.fuelType,
    transmission: req.query.transmission,
    seatingCapacity: req.query.seatingCapacity ? parseInt(req.query.seatingCapacity) : null,
    features: req.query.features ? req.query.features.split(',') : null,
    sortBy: req.query.sortBy || 'createdAt',
    sortOrder: req.query.sortOrder || 'desc',
    page: parseInt(req.query.page) || 1,
    limit: parseInt(req.query.limit) || 10
  };

  const vehicles = await Vehicle.searchVehicles(searchParams);
  
  // Get total count for pagination
  const totalQuery = Vehicle.find({
    isActive: true,
    isAvailable: true,
    maintenanceMode: false
  });
  
  if (searchParams.location && searchParams.location.city) {
    totalQuery.where('location.city').regex(new RegExp(searchParams.location.city, 'i'));
  }
  if (searchParams.vehicleType) {
    totalQuery.where('vehicleType', searchParams.vehicleType);
  }
  if (searchParams.brand) {
    totalQuery.where('brand').regex(new RegExp(searchParams.brand, 'i'));
  }
  if (searchParams.fuelType) {
    totalQuery.where('fuelType', searchParams.fuelType);
  }
  if (searchParams.transmission) {
    totalQuery.where('transmission', searchParams.transmission);
  }
  if (searchParams.seatingCapacity) {
    totalQuery.where('seatingCapacity').gte(searchParams.seatingCapacity);
  }
  
  const total = await totalQuery.countDocuments();
  
  res.status(200).json({
    success: true,
    count: vehicles.length,
    total,
    pagination: {
      page: searchParams.page,
      limit: searchParams.limit,
      pages: Math.ceil(total / searchParams.limit)
    },
    data: vehicles
  });
});

// @desc    Get single vehicle
// @route   GET /api/vehicles/:id
// @access  Public
exports.getVehicle = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findById(req.params.id)
    .populate('owner', 'firstName lastName email phone averageRating totalRatings')
    .populate({
      path: 'reviews',
      populate: {
        path: 'user',
        select: 'firstName lastName avatar'
      },
      options: { sort: { createdAt: -1 }, limit: 10 }
    });

  if (!vehicle) {
    throw new AppError('Vehicle not found', 404);
  }

  // Increment view count
  await vehicle.incrementViews();

  res.status(200).json({
    success: true,
    data: vehicle
  });
});

// @desc    Check vehicle availability
// @route   GET /api/vehicles/:id/availability
// @access  Public
exports.checkAvailability = asyncHandler(async (req, res) => {
  const { startDate, endDate } = req.query;
  
  if (!startDate || !endDate) {
    throw new AppError('Start date and end date are required', 400);
  }

  const vehicle = await Vehicle.findById(req.params.id);
  if (!vehicle) {
    throw new AppError('Vehicle not found', 404);
  }

  const isAvailable = await Booking.checkVehicleAvailability(
    req.params.id,
    new Date(startDate),
    new Date(endDate)
  );

  const pricing = vehicle.calculatePrice(startDate, endDate);

  res.status(200).json({
    success: true,
    data: {
      isAvailable,
      pricing,
      vehicle: {
        id: vehicle._id,
        name: vehicle.name,
        images: vehicle.images,
        pricing: vehicle.pricing
      }
    }
  });
});

// @desc    Get nearby vehicles
// @route   GET /api/vehicles/nearby
// @access  Public
exports.getNearbyVehicles = asyncHandler(async (req, res) => {
  const { latitude, longitude, radius = 10000 } = req.query;
  
  if (!latitude || !longitude) {
    throw new AppError('Latitude and longitude are required', 400);
  }

  const vehicles = await Vehicle.findNearby(
    [parseFloat(longitude), parseFloat(latitude)],
    parseInt(radius)
  ).limit(20);

  res.status(200).json({
    success: true,
    count: vehicles.length,
    data: vehicles
  });
});

// @desc    Get popular vehicles
// @route   GET /api/vehicles/popular
// @access  Public
exports.getPopularVehicles = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 10;
  const vehicles = await Vehicle.getPopularVehicles(limit);

  res.status(200).json({
    success: true,
    count: vehicles.length,
    data: vehicles
  });
});

// @desc    Create new vehicle
// @route   POST /api/vehicles
// @access  Private (Admin/Owner)
exports.createVehicle = asyncHandler(async (req, res) => {
  // Add owner from authenticated user
  req.body.owner = req.user._id;
  
  const vehicle = await Vehicle.create(req.body);
  await vehicle.populate('owner', 'firstName lastName email phone');

  res.status(201).json({
    success: true,
    data: vehicle
  });
});

// @desc    Update vehicle
// @route   PUT /api/vehicles/:id
// @access  Private (Admin/Owner)
exports.updateVehicle = asyncHandler(async (req, res) => {
  let vehicle = await Vehicle.findById(req.params.id);

  if (!vehicle) {
    throw new AppError('Vehicle not found', 404);
  }

  // Check ownership
  if (vehicle.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    throw new AppError('Not authorized to update this vehicle', 403);
  }

  vehicle = await Vehicle.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  }).populate('owner', 'firstName lastName email phone');

  res.status(200).json({
    success: true,
    data: vehicle
  });
});

// @desc    Delete vehicle
// @route   DELETE /api/vehicles/:id
// @access  Private (Admin/Owner)
exports.deleteVehicle = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findById(req.params.id);

  if (!vehicle) {
    throw new AppError('Vehicle not found', 404);
  }

  // Check ownership
  if (vehicle.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    throw new AppError('Not authorized to delete this vehicle', 403);
  }

  // Check for active bookings
  const activeBookings = await Booking.find({
    vehicle: req.params.id,
    status: { $in: ['confirmed', 'active'] }
  });

  if (activeBookings.length > 0) {
    throw new AppError('Cannot delete vehicle with active bookings', 400);
  }

  await vehicle.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Vehicle deleted successfully'
  });
});

// @desc    Upload vehicle images
// @route   POST /api/vehicles/:id/images
// @access  Private (Admin/Owner)
exports.uploadVehicleImages = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findById(req.params.id);

  if (!vehicle) {
    throw new AppError('Vehicle not found', 404);
  }

  // Check ownership
  if (vehicle.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    throw new AppError('Not authorized to update this vehicle', 403);
  }

  // Assuming images are uploaded and URLs are in req.body.images
  const imageUrls = req.body.images || [];
  
  imageUrls.forEach(url => {
    vehicle.images.push({
      url,
      isPrimary: vehicle.images.length === 0 // First image is primary
    });
  });

  await vehicle.save();

  res.status(200).json({
    success: true,
    data: vehicle.images
  });
});

// @desc    Set primary image
// @route   PUT /api/vehicles/:id/images/:imageId/primary
// @access  Private (Admin/Owner)
exports.setPrimaryImage = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findById(req.params.id);

  if (!vehicle) {
    throw new AppError('Vehicle not found', 404);
  }

  // Check ownership
  if (vehicle.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    throw new AppError('Not authorized to update this vehicle', 403);
  }

  // Reset all images to non-primary
  vehicle.images.forEach(img => {
    img.isPrimary = false;
  });

  // Set selected image as primary
  const selectedImage = vehicle.images.id(req.params.imageId);
  if (!selectedImage) {
    throw new AppError('Image not found', 404);
  }

  selectedImage.isPrimary = true;
  await vehicle.save();

  res.status(200).json({
    success: true,
    data: vehicle.images
  });
});

// @desc    Toggle vehicle availability
// @route   PATCH /api/vehicles/:id/availability
// @access  Private (Admin/Owner)
exports.toggleAvailability = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findById(req.params.id);

  if (!vehicle) {
    throw new AppError('Vehicle not found', 404);
  }

  // Check ownership
  if (vehicle.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    throw new AppError('Not authorized to update this vehicle', 403);
  }

  vehicle.isAvailable = !vehicle.isAvailable;
  await vehicle.save();

  res.status(200).json({
    success: true,
    data: {
      vehicleId: vehicle._id,
      isAvailable: vehicle.isAvailable
    }
  });
});

// @desc    Toggle maintenance mode
// @route   PATCH /api/vehicles/:id/maintenance
// @access  Private (Admin/Owner)
exports.toggleMaintenanceMode = asyncHandler(async (req, res) => {
  const { reason } = req.body;
  const vehicle = await Vehicle.findById(req.params.id);

  if (!vehicle) {
    throw new AppError('Vehicle not found', 404);
  }

  // Check ownership
  if (vehicle.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    throw new AppError('Not authorized to update this vehicle', 403);
  }

  vehicle.maintenanceMode = !vehicle.maintenanceMode;
  
  if (vehicle.maintenanceMode) {
    vehicle.maintenanceReason = reason || 'Scheduled maintenance';
  } else {
    vehicle.maintenanceReason = undefined;
  }

  await vehicle.save();

  res.status(200).json({
    success: true,
    data: {
      vehicleId: vehicle._id,
      maintenanceMode: vehicle.maintenanceMode,
      maintenanceReason: vehicle.maintenanceReason
    }
  });
});

// @desc    Add special offer
// @route   POST /api/vehicles/:id/offers
// @access  Private (Admin/Owner)
exports.addSpecialOffer = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findById(req.params.id);

  if (!vehicle) {
    throw new AppError('Vehicle not found', 404);
  }

  // Check ownership
  if (vehicle.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    throw new AppError('Not authorized to update this vehicle', 403);
  }

  vehicle.addSpecialOffer(req.body);
  await vehicle.save();

  res.status(200).json({
    success: true,
    data: vehicle.specialOffers
  });
});

// @desc    Get vehicle analytics
// @route   GET /api/vehicles/:id/analytics
// @access  Private (Admin/Owner)
exports.getVehicleAnalytics = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findById(req.params.id);

  if (!vehicle) {
    throw new AppError('Vehicle not found', 404);
  }

  // Check ownership
  if (vehicle.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    throw new AppError('Not authorized to view this data', 403);
  }

  const analytics = await Vehicle.getVehicleAnalytics(req.params.id);

  res.status(200).json({
    success: true,
    data: {
      vehicle: {
        id: vehicle._id,
        name: vehicle.name,
        views: vehicle.views
      },
      analytics
    }
  });
});

// @desc    Get vehicles by owner
// @route   GET /api/vehicles/owner/:ownerId
// @access  Private (Admin/Owner)
exports.getVehiclesByOwner = asyncHandler(async (req, res) => {
  const ownerId = req.params.ownerId || req.user._id;
  
  // Check authorization
  if (req.user._id.toString() !== ownerId && req.user.role !== 'admin') {
    throw new AppError('Not authorized to view these vehicles', 403);
  }

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const vehicles = await Vehicle.find({ owner: ownerId })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .select('-documents -insurance.claimHistory');

  const total = await Vehicle.countDocuments({ owner: ownerId });

  res.status(200).json({
    success: true,
    count: vehicles.length,
    total,
    pagination: {
      page,
      limit,
      pages: Math.ceil(total / limit)
    },
    data: vehicles
  });
});

// @desc    Verify vehicle
// @route   PATCH /api/vehicles/:id/verify
// @access  Private (Admin only)
exports.verifyVehicle = asyncHandler(async (req, res) => {
  const { status, notes } = req.body;
  
  const vehicle = await Vehicle.findById(req.params.id);

  if (!vehicle) {
    throw new AppError('Vehicle not found', 404);
  }

  vehicle.verificationStatus = status;
  vehicle.verifiedBy = req.user._id;
  vehicle.verifiedAt = new Date();

  if (notes) {
    vehicle.adminNotes = vehicle.adminNotes || [];
    vehicle.adminNotes.push({
      note: notes,
      addedBy: req.user._id,
      addedAt: new Date()
    });
  }

  await vehicle.save();

  // Send notification to owner
  // TODO: Implement notification service

  res.status(200).json({
    success: true,
    data: {
      vehicleId: vehicle._id,
      verificationStatus: vehicle.verificationStatus,
      verifiedAt: vehicle.verifiedAt
    }
  });
});
