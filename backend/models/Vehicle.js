const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  // Basic Information
  name: {
    type: String,
    required: [true, 'Vehicle name is required'],
    trim: true,
    maxlength: [100, 'Vehicle name cannot exceed 100 characters']
  },
  brand: {
    type: String,
    required: [true, 'Brand is required'],
    trim: true
  },
  model: {
    type: String,
    required: [true, 'Model is required'],
    trim: true
  },
  year: {
    type: Number,
    required: [true, 'Year is required'],
    min: [1990, 'Year must be 1990 or later'],
    max: [new Date().getFullYear(), 'Year cannot be in the future']
  },
  color: {
    type: String,
    required: [true, 'Color is required'],
    trim: true
  },
  
  // Vehicle Type and Specifications
  vehicleType: {
    type: String,
    enum: ['car', 'bike', 'scooter', 'suv', 'luxury', 'van', 'truck'],
    required: [true, 'Vehicle type is required']
  },
  subType: {
    type: String,
    enum: ['sedan', 'hatchback', 'suv', 'crossover', 'convertible', 'coupe', 'wagon', 'pickup', 'sports', 'electric', 'hybrid']
  },
  fuelType: {
    type: String,
    enum: ['petrol', 'diesel', 'electric', 'hybrid', 'cng', 'lpg'],
    required: [true, 'Fuel type is required']
  },
  transmission: {
    type: String,
    enum: ['manual', 'automatic', 'cvt', 'amt'],
    required: [true, 'Transmission type is required']
  },
  seatingCapacity: {
    type: Number,
    required: [true, 'Seating capacity is required'],
    min: [1, 'Seating capacity must be at least 1'],
    max: [50, 'Seating capacity cannot exceed 50']
  },
  engineCapacity: {
    type: Number, // in CC
    required: [true, 'Engine capacity is required']
  },
  mileage: {
    type: Number, // km/l or km/charge
    required: [true, 'Mileage is required']
  },
  
  // Identification
  registrationNumber: {
    type: String,
    required: [true, 'Registration number is required'],
    unique: true,
    uppercase: true,
    trim: true
  },
  chassisNumber: {
    type: String,
    required: [true, 'Chassis number is required'],
    unique: true,
    trim: true
  },
  engineNumber: {
    type: String,
    required: [true, 'Engine number is required'],
    unique: true,
    trim: true
  },
  
  // Pricing
  pricing: {
    hourly: {
      type: Number,
      required: [true, 'Hourly rate is required'],
      min: [0, 'Hourly rate must be positive']
    },
    daily: {
      type: Number,
      required: [true, 'Daily rate is required'],
      min: [0, 'Daily rate must be positive']
    },
    weekly: {
      type: Number,
      min: [0, 'Weekly rate must be positive']
    },
    monthly: {
      type: Number,
      min: [0, 'Monthly rate must be positive']
    },
    securityDeposit: {
      type: Number,
      required: [true, 'Security deposit is required'],
      min: [0, 'Security deposit must be positive']
    },
    extraKmCharge: {
      type: Number,
      default: 0,
      min: [0, 'Extra km charge must be positive']
    },
    fuelPolicy: {
      type: String,
      enum: ['full-to-full', 'same-to-same', 'unlimited'],
      default: 'full-to-full'
    }
  },
  
  // Location
  location: {
    address: {
      type: String,
      required: [true, 'Address is required']
    },
    city: {
      type: String,
      required: [true, 'City is required']
    },
    state: {
      type: String,
      required: [true, 'State is required']
    },
    country: {
      type: String,
      required: [true, 'Country is required'],
      default: 'India'
    },
    zipCode: {
      type: String,
      required: [true, 'ZIP code is required']
    },
    coordinates: {
      latitude: {
        type: Number,
        required: [true, 'Latitude is required']
      },
      longitude: {
        type: Number,
        required: [true, 'Longitude is required']
      }
    },
    pickupLocations: [{
      name: String,
      address: String,
      coordinates: {
        latitude: Number,
        longitude: Number
      },
      additionalCharge: {
        type: Number,
        default: 0
      }
    }]
  },
  
  // Images
  images: [{
    url: {
      type: String,
      required: true
    },
    alt: String,
    isPrimary: {
      type: Boolean,
      default: false
    },
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Features and Amenities
  features: [{
    type: String,
    enum: [
      'ac', 'heater', 'music_system', 'bluetooth', 'usb_charging', 'gps_navigation',
      'reverse_camera', 'dash_cam', 'power_steering', 'power_windows', 'central_locking',
      'airbags', 'abs', 'cruise_control', 'sunroof', 'leather_seats', 'parking_sensors',
      'keyless_entry', 'push_start', 'fog_lights', 'aux_input', 'cd_player', 'fm_radio',
      'first_aid_kit', 'fire_extinguisher', 'tool_kit', 'spare_tire', 'helmet_provided'
    ]
  }],
  
  // Availability
  isActive: {
    type: Boolean,
    default: true
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  availabilityCalendar: [{
    date: {
      type: Date,
      required: true
    },
    isAvailable: {
      type: Boolean,
      default: true
    },
    reason: String,
    timeSlots: [{
      start: String, // HH:MM
      end: String,   // HH:MM
      isAvailable: {
        type: Boolean,
        default: true
      }
    }]
  }],
  
  // Maintenance
  maintenanceMode: {
    type: Boolean,
    default: false
  },
  maintenanceReason: String,
  nextMaintenanceDate: Date,
  lastMaintenanceDate: Date,
  maintenanceHistory: [{
    date: {
      type: Date,
      required: true
    },
    type: {
      type: String,
      enum: ['routine', 'repair', 'inspection', 'cleaning'],
      required: true
    },
    description: String,
    cost: Number,
    serviceCenter: String,
    nextServiceDate: Date
  }],
  
  // Documents
  documents: {
    registration: {
      type: String,
      required: [true, 'Registration document is required']
    },
    insurance: {
      type: String,
      required: [true, 'Insurance document is required']
    },
    permit: String,
    fitness: String,
    pollution: String
  },
  
  // Insurance
  insurance: {
    provider: {
      type: String,
      required: [true, 'Insurance provider is required']
    },
    policyNumber: {
      type: String,
      required: [true, 'Policy number is required']
    },
    expiryDate: {
      type: Date,
      required: [true, 'Insurance expiry date is required']
    },
    coverage: {
      type: String,
      required: [true, 'Insurance coverage is required']
    },
    claimHistory: [{
      date: Date,
      amount: Number,
      description: String,
      status: {
        type: String,
        enum: ['pending', 'approved', 'rejected', 'settled']
      }
    }]
  },
  
  // Owner/Fleet Information
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Owner is required']
  },
  fleetCompany: {
    type: String,
    trim: true
  },
  
  // Ratings and Reviews
  totalRatings: {
    type: Number,
    default: 0
  },
  averageRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  ratingDistribution: {
    5: { type: Number, default: 0 },
    4: { type: Number, default: 0 },
    3: { type: Number, default: 0 },
    2: { type: Number, default: 0 },
    1: { type: Number, default: 0 }
  },
  
  // Booking Statistics
  totalBookings: {
    type: Number,
    default: 0
  },
  totalRevenue: {
    type: Number,
    default: 0
  },
  totalKmTraveled: {
    type: Number,
    default: 0
  },
  
  // Rules and Policies
  rules: [{
    type: String,
    maxlength: [200, 'Rule cannot exceed 200 characters']
  }],
  cancellationPolicy: {
    type: String,
    enum: ['flexible', 'moderate', 'strict'],
    default: 'moderate'
  },
  minimumAge: {
    type: Number,
    default: 18,
    min: [18, 'Minimum age cannot be less than 18']
  },
  drivingLicenseRequired: {
    type: Boolean,
    default: true
  },
  
  // Description
  description: {
    type: String,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  additionalInfo: String,
  
  // Geofencing (Optional)
  geofencing: {
    enabled: {
      type: Boolean,
      default: false
    },
    boundaries: [{
      name: String,
      coordinates: [[Number]], // Array of [lng, lat] pairs
      type: {
        type: String,
        enum: ['allowed', 'restricted'],
        default: 'allowed'
      }
    }],
    penaltyAmount: {
      type: Number,
      default: 0
    }
  },
  
  // Instant Booking
  instantBooking: {
    type: Boolean,
    default: true
  },
  requiresApproval: {
    type: Boolean,
    default: false
  },
  
  // Fuel Management
  currentFuelLevel: {
    type: Number,
    min: 0,
    max: 100,
    default: 100
  },
  fuelCapacity: {
    type: Number, // in liters
    required: [true, 'Fuel capacity is required']
  },
  
  // Mileage Tracking
  currentMileage: {
    type: Number,
    default: 0
  },
  
  // Special Offers
  specialOffers: [{
    title: String,
    description: String,
    discountPercentage: Number,
    discountAmount: Number,
    validFrom: Date,
    validUntil: Date,
    isActive: {
      type: Boolean,
      default: true
    }
  }],
  
  // Verification Status
  verificationStatus: {
    type: String,
    enum: ['pending', 'verified', 'rejected'],
    default: 'pending'
  },
  verifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  verifiedAt: Date,
  
  // SEO
  slug: {
    type: String,
    unique: true,
    lowercase: true
  },
  tags: [String],
  
  // Analytics
  views: {
    type: Number,
    default: 0
  },
  searches: {
    type: Number,
    default: 0
  },
  bookingConversionRate: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for performance
vehicleSchema.index({ 'location.city': 1, 'location.state': 1 });
vehicleSchema.index({ vehicleType: 1 });
vehicleSchema.index({ 'pricing.hourly': 1 });
vehicleSchema.index({ 'pricing.daily': 1 });
vehicleSchema.index({ averageRating: -1 });
vehicleSchema.index({ isActive: 1, isAvailable: 1 });
vehicleSchema.index({ 'location.coordinates': '2dsphere' });
vehicleSchema.index({ owner: 1 });
vehicleSchema.index({ brand: 1, model: 1 });
vehicleSchema.index({ fuelType: 1 });
vehicleSchema.index({ transmission: 1 });
vehicleSchema.index({ seatingCapacity: 1 });
vehicleSchema.index({ slug: 1 });
vehicleSchema.index({ verificationStatus: 1 });

// Virtual for primary image
vehicleSchema.virtual('primaryImage').get(function() {
  const primaryImg = this.images.find(img => img.isPrimary);
  return primaryImg ? primaryImg.url : (this.images[0] ? this.images[0].url : '');
});

// Virtual for availability status
vehicleSchema.virtual('availabilityStatus').get(function() {
  if (!this.isActive) return 'inactive';
  if (this.maintenanceMode) return 'maintenance';
  if (!this.isAvailable) return 'unavailable';
  return 'available';
});

// Virtual for price range
vehicleSchema.virtual('priceRange').get(function() {
  return {
    min: this.pricing.hourly,
    max: this.pricing.daily,
    currency: 'INR'
  };
});

// Virtual for fuel efficiency
vehicleSchema.virtual('fuelEfficiency').get(function() {
  return {
    value: this.mileage,
    unit: this.fuelType === 'electric' ? 'km/charge' : 'km/l'
  };
});

// Virtual for vehicle age
vehicleSchema.virtual('age').get(function() {
  return new Date().getFullYear() - this.year;
});

// Pre-save middleware to generate slug
vehicleSchema.pre('save', function(next) {
  if (!this.slug || this.isModified('name') || this.isModified('brand') || this.isModified('model')) {
    this.slug = this.generateSlug();
  }
  next();
});

// Pre-save middleware to set primary image
vehicleSchema.pre('save', function(next) {
  if (this.images && this.images.length > 0) {
    const hasPrimary = this.images.some(img => img.isPrimary);
    if (!hasPrimary) {
      this.images[0].isPrimary = true;
    }
  }
  next();
});

// Instance method to generate slug
vehicleSchema.methods.generateSlug = function() {
  const baseSlug = `${this.brand}-${this.model}-${this.year}-${this.registrationNumber}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  
  return baseSlug;
};

// Instance method to calculate average rating
vehicleSchema.methods.calculateAverageRating = async function() {
  const Review = mongoose.model('Review');
  const stats = await Review.aggregate([
    { $match: { vehicle: this._id } },
    {
      $group: {
        _id: null,
        averageRating: { $avg: '$rating' },
        totalRatings: { $sum: 1 },
        ratingDistribution: {
          $push: '$rating'
        }
      }
    }
  ]);
  
  if (stats.length > 0) {
    this.averageRating = Math.round(stats[0].averageRating * 10) / 10;
    this.totalRatings = stats[0].totalRatings;
    
    // Calculate rating distribution
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    stats[0].ratingDistribution.forEach(rating => {
      distribution[rating] = (distribution[rating] || 0) + 1;
    });
    this.ratingDistribution = distribution;
  } else {
    this.averageRating = 0;
    this.totalRatings = 0;
    this.ratingDistribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  }
};

// Instance method to check availability
vehicleSchema.methods.checkAvailability = function(startDate, endDate) {
  if (!this.isActive || !this.isAvailable || this.maintenanceMode) {
    return false;
  }
  
  // Check if dates fall within available calendar
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  // Simple availability check - can be enhanced with complex logic
  return true;
};

// Instance method to calculate price
vehicleSchema.methods.calculatePrice = function(startDate, endDate, addOns = []) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const durationHours = Math.ceil((end - start) / (1000 * 60 * 60));
  const durationDays = Math.ceil(durationHours / 24);
  
  let basePrice = 0;
  
  // Calculate base price based on duration
  if (durationHours <= 4) {
    basePrice = this.pricing.hourly * durationHours;
  } else if (durationDays <= 1) {
    basePrice = this.pricing.daily;
  } else if (durationDays <= 7) {
    basePrice = this.pricing.daily * durationDays;
  } else if (durationDays <= 30) {
    basePrice = (this.pricing.weekly || this.pricing.daily * 7) * Math.ceil(durationDays / 7);
  } else {
    basePrice = (this.pricing.monthly || this.pricing.daily * 30) * Math.ceil(durationDays / 30);
  }
  
  // Calculate add-ons price
  let addOnsPrice = 0;
  if (addOns && addOns.length > 0) {
    addOnsPrice = addOns.reduce((total, addon) => {
      return total + (addon.price * (addon.quantity || 1));
    }, 0);
  }
  
  const subtotal = basePrice + addOnsPrice;
  const tax = subtotal * 0.18; // 18% GST
  const total = subtotal + tax;
  
  return {
    basePrice,
    addOnsPrice,
    subtotal,
    tax,
    total,
    securityDeposit: this.pricing.securityDeposit,
    duration: {
      hours: durationHours,
      days: durationDays
    }
  };
};

// Instance method to add special offer
vehicleSchema.methods.addSpecialOffer = function(offerData) {
  this.specialOffers.push(offerData);
};

// Instance method to increment views
vehicleSchema.methods.incrementViews = function() {
  this.views += 1;
  return this.save();
};

// Static method to find nearby vehicles
vehicleSchema.statics.findNearby = function(coordinates, maxDistance = 10000) {
  return this.find({
    'location.coordinates': {
      $near: {
        $geometry: {
          type: 'Point',
          coordinates: coordinates // [longitude, latitude]
        },
        $maxDistance: maxDistance // in meters
      }
    },
    isActive: true,
    isAvailable: true,
    maintenanceMode: false
  });
};

// Static method to search vehicles
vehicleSchema.statics.searchVehicles = function(searchParams) {
  const {
    location,
    pickupDate,
    dropoffDate,
    vehicleType,
    priceRange,
    brand,
    fuelType,
    transmission,
    seatingCapacity,
    features,
    sortBy,
    sortOrder,
    page = 1,
    limit = 10
  } = searchParams;
  
  let query = {
    isActive: true,
    isAvailable: true,
    maintenanceMode: false
  };
  
  // Location filter
  if (location && location.city) {
    query['location.city'] = new RegExp(location.city, 'i');
  }
  
  // Vehicle type filter
  if (vehicleType) {
    query.vehicleType = vehicleType;
  }
  
  // Price range filter
  if (priceRange) {
    if (priceRange.min) query['pricing.hourly'] = { $gte: priceRange.min };
    if (priceRange.max) query['pricing.hourly'] = { ...query['pricing.hourly'], $lte: priceRange.max };
  }
  
  // Brand filter
  if (brand) {
    query.brand = new RegExp(brand, 'i');
  }
  
  // Fuel type filter
  if (fuelType) {
    query.fuelType = fuelType;
  }
  
  // Transmission filter
  if (transmission) {
    query.transmission = transmission;
  }
  
  // Seating capacity filter
  if (seatingCapacity) {
    query.seatingCapacity = { $gte: seatingCapacity };
  }
  
  // Features filter
  if (features && features.length > 0) {
    query.features = { $all: features };
  }
  
  // Sorting
  let sort = {};
  if (sortBy) {
    const order = sortOrder === 'desc' ? -1 : 1;
    switch (sortBy) {
      case 'price':
        sort['pricing.hourly'] = order;
        break;
      case 'rating':
        sort.averageRating = order;
        break;
      case 'popularity':
        sort.totalBookings = order;
        break;
      default:
        sort.createdAt = -1;
    }
  } else {
    sort.createdAt = -1;
  }
  
  const skip = (page - 1) * limit;
  
  return this.find(query)
    .sort(sort)
    .skip(skip)
    .limit(limit)
    .populate('owner', 'firstName lastName averageRating totalRatings')
    .select('-documents -insurance.claimHistory -maintenanceHistory');
};

// Static method to get popular vehicles
vehicleSchema.statics.getPopularVehicles = function(limit = 10) {
  return this.find({
    isActive: true,
    isAvailable: true,
    maintenanceMode: false
  })
  .sort({ totalBookings: -1, averageRating: -1 })
  .limit(limit)
  .populate('owner', 'firstName lastName averageRating');
};

// Static method to get vehicle analytics
vehicleSchema.statics.getVehicleAnalytics = async function(vehicleId) {
  const Booking = mongoose.model('Booking');
  
  const analytics = await Booking.aggregate([
    { $match: { vehicle: mongoose.Types.ObjectId(vehicleId) } },
    {
      $group: {
        _id: null,
        totalBookings: { $sum: 1 },
        totalRevenue: { $sum: '$totalAmount' },
        avgBookingValue: { $avg: '$totalAmount' },
        totalKmTraveled: { $sum: '$distanceTraveled' }
      }
    }
  ]);
  
  return analytics.length > 0 ? analytics[0] : {
    totalBookings: 0,
    totalRevenue: 0,
    avgBookingValue: 0,
    totalKmTraveled: 0
  };
};

module.exports = mongoose.model('Vehicle', vehicleSchema);
