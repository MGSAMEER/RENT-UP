const Joi = require('joi');

const schemas = {
  register: Joi.object({
    firstName: Joi.string().min(2).max(30).required(),
    lastName: Joi.string().min(2).max(30).required(),
    email: Joi.string().email().required(),
    phone: Joi.string().pattern(/^[\+]?[1-9][\d]{0,15}$/).required(),
    password: Joi.string().min(8).required(),
    dateOfBirth: Joi.date().required(),
    gender: Joi.string().valid('male', 'female', 'other').required(),
    address: Joi.object({
      street: Joi.string().required(),
      city: Joi.string().required(),
      state: Joi.string().required(),
      country: Joi.string().default('India'),
      zipCode: Joi.string().required()
    }).required(),
    referralCode: Joi.string().optional()
  }),
  
  login: Joi.object({
    identifier: Joi.string().required(), // email or phone
    password: Joi.string().required()
  }),
  
  verifyOtp: Joi.object({
    phone: Joi.string().pattern(/^[\+]?[1-9][\d]{0,15}$/).required(),
    otp: Joi.string().length(6).required()
  }),
  
  resetPassword: Joi.object({
    email: Joi.string().email().required(),
    token: Joi.string().required(),
    password: Joi.string().min(8).required()
  }),
  
  forgotPassword: Joi.object({
    email: Joi.string().email().required()
  }),
  
  changePassword: Joi.object({
    currentPassword: Joi.string().required(),
    newPassword: Joi.string().min(8).required()
  }),
  
  updateProfile: Joi.object({
    firstName: Joi.string().min(2).max(30).optional(),
    lastName: Joi.string().min(2).max(30).optional(),
    dateOfBirth: Joi.date().optional(),
    gender: Joi.string().valid('male', 'female', 'other').optional(),
    address: Joi.object({
      street: Joi.string().optional(),
      city: Joi.string().optional(),
      state: Joi.string().optional(),
      country: Joi.string().optional(),
      zipCode: Joi.string().optional()
    }).optional(),
    preferences: Joi.object({
      notifications: Joi.object({
        email: Joi.boolean().optional(),
        sms: Joi.boolean().optional(),
        push: Joi.boolean().optional(),
        inApp: Joi.boolean().optional()
      }).optional(),
      language: Joi.string().optional(),
      currency: Joi.string().optional(),
      theme: Joi.string().valid('light', 'dark', 'auto').optional()
    }).optional()
  }),
  
  addKyc: Joi.object({
    documentType: Joi.string().valid('driving_license', 'passport', 'national_id', 'voter_id').required(),
    documentNumber: Joi.string().required(),
    expiryDate: Joi.date().required(),
    issuedDate: Joi.date().required(),
    issuingAuthority: Joi.string().required()
  }),
  
  vehicleSearch: Joi.object({
    location: Joi.object({
      city: Joi.string().required(),
      coordinates: Joi.object({
        latitude: Joi.number().required(),
        longitude: Joi.number().required()
      }).optional()
    }).required(),
    pickupDate: Joi.date().required(),
    dropoffDate: Joi.date().required(),
    vehicleType: Joi.string().valid('car', 'bike', 'scooter', 'suv', 'luxury').optional(),
    priceRange: Joi.object({
      min: Joi.number().min(0).optional(),
      max: Joi.number().min(0).optional()
    }).optional(),
    brand: Joi.string().optional(),
    fuelType: Joi.string().valid('petrol', 'diesel', 'electric', 'hybrid').optional(),
    transmission: Joi.string().valid('manual', 'automatic').optional(),
    seatingCapacity: Joi.number().min(1).max(10).optional(),
    features: Joi.array().items(Joi.string()).optional(),
    sortBy: Joi.string().valid('price', 'rating', 'popularity', 'distance').optional(),
    sortOrder: Joi.string().valid('asc', 'desc').optional(),
    page: Joi.number().min(1).optional(),
    limit: Joi.number().min(1).max(50).optional()
  }),
  
  createBooking: Joi.object({
    vehicleId: Joi.string().required(),
    pickupDate: Joi.date().required(),
    dropoffDate: Joi.date().required(),
    pickupLocation: Joi.object({
      address: Joi.string().required(),
      coordinates: Joi.object({
        latitude: Joi.number().required(),
        longitude: Joi.number().required()
      }).required()
    }).required(),
    dropoffLocation: Joi.object({
      address: Joi.string().required(),
      coordinates: Joi.object({
        latitude: Joi.number().required(),
        longitude: Joi.number().required()
      }).required()
    }).required(),
    addOns: Joi.array().items(Joi.object({
      name: Joi.string().required(),
      price: Joi.number().required(),
      quantity: Joi.number().default(1)
    })).optional(),
    promoCode: Joi.string().optional(),
    paymentMethod: Joi.string().valid('razorpay', 'stripe', 'wallet').required()
  }),
  
  updateBooking: Joi.object({
    pickupDate: Joi.date().optional(),
    dropoffDate: Joi.date().optional(),
    pickupLocation: Joi.object({
      address: Joi.string().required(),
      coordinates: Joi.object({
        latitude: Joi.number().required(),
        longitude: Joi.number().required()
      }).required()
    }).optional(),
    dropoffLocation: Joi.object({
      address: Joi.string().required(),
      coordinates: Joi.object({
        latitude: Joi.number().required(),
        longitude: Joi.number().required()
      }).required()
    }).optional(),
    addOns: Joi.array().items(Joi.object({
      name: Joi.string().required(),
      price: Joi.number().required(),
      quantity: Joi.number().default(1)
    })).optional(),
    promoCode: Joi.string().optional()
  }),
  
  addReview: Joi.object({
    bookingId: Joi.string().required(),
    rating: Joi.number().min(1).max(5).required(),
    comment: Joi.string().max(500).optional(),
    reviewType: Joi.string().valid('vehicle', 'service', 'overall').required()
  }),
  
  createPayment: Joi.object({
    bookingId: Joi.string().required(),
    amount: Joi.number().min(1).required(),
    currency: Joi.string().default('INR'),
    paymentMethod: Joi.string().valid('razorpay', 'stripe', 'wallet').required()
  }),
  
  verifyPayment: Joi.object({
    paymentId: Joi.string().required(),
    orderId: Joi.string().required(),
    signature: Joi.string().required(),
    bookingId: Joi.string().required()
  }),
  
  refundPayment: Joi.object({
    paymentId: Joi.string().required(),
    amount: Joi.number().min(1).optional(),
    reason: Joi.string().required()
  }),
  
  addVehicle: Joi.object({
    name: Joi.string().required(),
    brand: Joi.string().required(),
    model: Joi.string().required(),
    year: Joi.number().min(1990).max(new Date().getFullYear()).required(),
    vehicleType: Joi.string().valid('car', 'bike', 'scooter', 'suv', 'luxury').required(),
    fuelType: Joi.string().valid('petrol', 'diesel', 'electric', 'hybrid').required(),
    transmission: Joi.string().valid('manual', 'automatic').required(),
    seatingCapacity: Joi.number().min(1).max(10).required(),
    pricing: Joi.object({
      hourly: Joi.number().min(0).required(),
      daily: Joi.number().min(0).required(),
      weekly: Joi.number().min(0).optional(),
      monthly: Joi.number().min(0).optional()
    }).required(),
    location: Joi.object({
      address: Joi.string().required(),
      city: Joi.string().required(),
      state: Joi.string().required(),
      coordinates: Joi.object({
        latitude: Joi.number().required(),
        longitude: Joi.number().required()
      }).required()
    }).required(),
    features: Joi.array().items(Joi.string()).optional(),
    description: Joi.string().max(1000).optional(),
    rules: Joi.array().items(Joi.string()).optional(),
    insurance: Joi.object({
      provider: Joi.string().required(),
      policyNumber: Joi.string().required(),
      expiryDate: Joi.date().required(),
      coverage: Joi.string().required()
    }).required(),
    documents: Joi.object({
      registration: Joi.string().required(),
      insurance: Joi.string().required(),
      permit: Joi.string().optional(),
      fitness: Joi.string().optional()
    }).required()
  }),
  
  updateVehicle: Joi.object({
    name: Joi.string().optional(),
    brand: Joi.string().optional(),
    model: Joi.string().optional(),
    year: Joi.number().min(1990).max(new Date().getFullYear()).optional(),
    vehicleType: Joi.string().valid('car', 'bike', 'scooter', 'suv', 'luxury').optional(),
    fuelType: Joi.string().valid('petrol', 'diesel', 'electric', 'hybrid').optional(),
    transmission: Joi.string().valid('manual', 'automatic').optional(),
    seatingCapacity: Joi.number().min(1).max(10).optional(),
    pricing: Joi.object({
      hourly: Joi.number().min(0).optional(),
      daily: Joi.number().min(0).optional(),
      weekly: Joi.number().min(0).optional(),
      monthly: Joi.number().min(0).optional()
    }).optional(),
    location: Joi.object({
      address: Joi.string().optional(),
      city: Joi.string().optional(),
      state: Joi.string().optional(),
      coordinates: Joi.object({
        latitude: Joi.number().optional(),
        longitude: Joi.number().optional()
      }).optional()
    }).optional(),
    features: Joi.array().items(Joi.string()).optional(),
    description: Joi.string().max(1000).optional(),
    rules: Joi.array().items(Joi.string()).optional(),
    isActive: Joi.boolean().optional(),
    isAvailable: Joi.boolean().optional(),
    maintenanceMode: Joi.boolean().optional(),
    maintenanceReason: Joi.string().optional()
  })
};

const validateRequest = (schemaName) => {
  return (req, res, next) => {
    const schema = schemas[schemaName];
    
    if (!schema) {
      return res.status(400).json({
        success: false,
        message: 'Invalid validation schema'
      });
    }
    
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      allowUnknown: false,
      stripUnknown: true
    });
    
    if (error) {
      const errorDetails = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));
      
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: errorDetails
      });
    }
    
    req.body = value;
    next();
  };
};

module.exports = {
  validateRequest,
  schemas
};
