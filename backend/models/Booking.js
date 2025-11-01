const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  // Basic Information
  bookingId: {
    type: String,
    unique: true,
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User is required']
  },
  vehicle: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vehicle',
    required: [true, 'Vehicle is required']
  },
  
  // Booking Dates
  pickupDate: {
    type: Date,
    required: [true, 'Pickup date is required']
  },
  dropoffDate: {
    type: Date,
    required: [true, 'Dropoff date is required']
  },
  actualPickupDate: Date,
  actualDropoffDate: Date,
  
  // Locations
  pickupLocation: {
    address: {
      type: String,
      required: [true, 'Pickup address is required']
    },
    coordinates: {
      latitude: {
        type: Number,
        required: [true, 'Pickup latitude is required']
      },
      longitude: {
        type: Number,
        required: [true, 'Pickup longitude is required']
      }
    },
    contactPerson: {
      name: String,
      phone: String
    }
  },
  dropoffLocation: {
    address: {
      type: String,
      required: [true, 'Dropoff address is required']
    },
    coordinates: {
      latitude: {
        type: Number,
        required: [true, 'Dropoff latitude is required']
      },
      longitude: {
        type: Number,
        required: [true, 'Dropoff longitude is required']
      }
    },
    contactPerson: {
      name: String,
      phone: String
    }
  },
  
  // Pricing Details
  pricing: {
    basePrice: {
      type: Number,
      required: [true, 'Base price is required']
    },
    addOnsPrice: {
      type: Number,
      default: 0
    },
    discountAmount: {
      type: Number,
      default: 0
    },
    taxAmount: {
      type: Number,
      required: [true, 'Tax amount is required']
    },
    totalAmount: {
      type: Number,
      required: [true, 'Total amount is required']
    },
    securityDeposit: {
      type: Number,
      required: [true, 'Security deposit is required']
    },
    extraCharges: [{
      type: {
        type: String,
        enum: ['fuel', 'damage', 'late_return', 'cleaning', 'toll', 'parking', 'extra_km'],
        required: true
      },
      amount: {
        type: Number,
        required: true
      },
      description: String,
      addedAt: {
        type: Date,
        default: Date.now
      }
    }]
  },
  
  // Add-ons
  addOns: [{
    name: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    quantity: {
      type: Number,
      default: 1
    },
    description: String
  }],
  
  // Promo Code
  promoCode: {
    code: String,
    discountType: {
      type: String,
      enum: ['percentage', 'fixed']
    },
    discountValue: Number,
    appliedAmount: Number
  },
  
  // Booking Status
  status: {
    type: String,
    enum: [
      'pending',
      'confirmed',
      'payment_pending',
      'active',
      'completed',
      'cancelled',
      'no_show',
      'in_dispute'
    ],
    default: 'pending'
  },
  
  // Payment Information
  payment: {
    method: {
      type: String,
      enum: ['razorpay', 'stripe', 'paypal', 'wallet', 'cash'],
      required: [true, 'Payment method is required']
    },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'refunded', 'partially_refunded'],
      default: 'pending'
    },
    transactionId: String,
    paymentGatewayResponse: mongoose.Schema.Types.Mixed,
    paidAmount: {
      type: Number,
      default: 0
    },
    refundAmount: {
      type: Number,
      default: 0
    },
    refundReason: String,
    refundDate: Date
  },
  
  // Vehicle Condition
  vehicleCondition: {
    pickup: {
      fuelLevel: {
        type: Number,
        min: 0,
        max: 100
      },
      mileage: Number,
      damages: [{
        type: String,
        description: String,
        images: [String],
        severity: {
          type: String,
          enum: ['minor', 'major', 'critical']
        }
      }],
      notes: String,
      inspectedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      inspectedAt: Date,
      images: [String]
    },
    dropoff: {
      fuelLevel: {
        type: Number,
        min: 0,
        max: 100
      },
      mileage: Number,
      damages: [{
        type: String,
        description: String,
        images: [String],
        severity: {
          type: String,
          enum: ['minor', 'major', 'critical']
        }
      }],
      notes: String,
      inspectedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      inspectedAt: Date,
      images: [String]
    }
  },
  
  // Trip Details
  tripDetails: {
    distanceTraveled: {
      type: Number,
      default: 0
    },
    actualDuration: {
      hours: Number,
      minutes: Number
    },
    route: [{
      latitude: Number,
      longitude: Number,
      timestamp: Date
    }],
    maxSpeed: Number,
    averageSpeed: Number
  },
  
  // Documents
  documents: {
    agreement: String,
    invoice: String,
    receipt: String,
    damageReport: String
  },
  
  // Cancellation
  cancellation: {
    cancelledBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    cancelledAt: Date,
    reason: String,
    refundAmount: Number,
    cancellationFee: {
      type: Number,
      default: 0
    }
  },
  
  // Reviews and Ratings
  userReview: {
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    comment: String,
    images: [String],
    reviewDate: Date
  },
  ownerReview: {
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    comment: String,
    reviewDate: Date
  },
  
  // Communication
  messages: [{
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    message: {
      type: String,
      required: true
    },
    timestamp: {
      type: Date,
      default: Date.now
    },
    messageType: {
      type: String,
      enum: ['text', 'image', 'system'],
      default: 'text'
    },
    attachments: [String]
  }],
  
  // Emergency Contact
  emergencyContact: {
    name: String,
    phone: String,
    relation: String
  },
  
  // Special Instructions
  specialInstructions: String,
  
  // Delivery Service (if applicable)
  delivery: {
    required: {
      type: Boolean,
      default: false
    },
    pickupDelivery: {
      requested: Boolean,
      fee: Number,
      status: {
        type: String,
        enum: ['pending', 'in_progress', 'completed', 'failed']
      },
      driverAssigned: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      }
    },
    dropoffDelivery: {
      requested: Boolean,
      fee: Number,
      status: {
        type: String,
        enum: ['pending', 'in_progress', 'completed', 'failed']
      },
      driverAssigned: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      }
    }
  },
  
  // Insurance Claims
  insuranceClaim: {
    filed: {
      type: Boolean,
      default: false
    },
    claimNumber: String,
    provider: String,
    amount: Number,
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'settled']
    },
    filedDate: Date,
    documents: [String]
  },
  
  // Extensions
  extensions: [{
    originalDropoffDate: Date,
    newDropoffDate: Date,
    additionalAmount: Number,
    reason: String,
    requestedAt: Date,
    approvedAt: Date,
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  }],
  
  // Notifications Sent
  notificationsSent: [{
    type: {
      type: String,
      enum: ['booking_confirmation', 'payment_reminder', 'pickup_reminder', 'return_reminder', 'cancellation']
    },
    sentAt: Date,
    channel: {
      type: String,
      enum: ['email', 'sms', 'push', 'in_app']
    }
  }],
  
  // Admin Notes
  adminNotes: [{
    note: String,
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    addedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Booking Source
  source: {
    type: String,
    enum: ['web', 'mobile', 'admin', 'api', 'phone'],
    default: 'web'
  },
  
  // Referral Information
  referralCode: String,
  referredBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for performance
bookingSchema.index({ bookingId: 1 });
bookingSchema.index({ user: 1 });
bookingSchema.index({ vehicle: 1 });
bookingSchema.index({ status: 1 });
bookingSchema.index({ pickupDate: 1, dropoffDate: 1 });
bookingSchema.index({ 'payment.status': 1 });
bookingSchema.index({ createdAt: -1 });

// Virtual for booking duration
bookingSchema.virtual('duration').get(function() {
  if (!this.pickupDate || !this.dropoffDate) return null;
  
  const duration = this.dropoffDate - this.pickupDate;
  const hours = Math.ceil(duration / (1000 * 60 * 60));
  const days = Math.ceil(hours / 24);
  
  return {
    milliseconds: duration,
    hours: hours,
    days: days,
    formatted: days > 1 ? `${days} days` : `${hours} hours`
  };
});

// Virtual for total trip cost
bookingSchema.virtual('totalCost').get(function() {
  return this.pricing.totalAmount + this.pricing.extraCharges.reduce((sum, charge) => sum + charge.amount, 0);
});

// Virtual for booking summary
bookingSchema.virtual('summary').get(function() {
  return {
    id: this.bookingId,
    status: this.status,
    vehicle: this.vehicle,
    duration: this.duration,
    totalAmount: this.totalCost,
    pickupDate: this.pickupDate,
    dropoffDate: this.dropoffDate
  };
});

// Pre-save middleware to generate booking ID
bookingSchema.pre('save', function(next) {
  if (!this.bookingId) {
    this.bookingId = this.generateBookingId();
  }
  next();
});

// Instance method to generate booking ID
bookingSchema.methods.generateBookingId = function() {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substr(2, 5);
  return `RNT${timestamp}${random}`.toUpperCase();
};

// Instance method to calculate refund amount
bookingSchema.methods.calculateRefundAmount = function() {
  const now = new Date();
  const pickupDate = new Date(this.pickupDate);
  const hoursUntilPickup = (pickupDate - now) / (1000 * 60 * 60);
  
  let refundPercentage = 0;
  
  if (hoursUntilPickup >= 24) {
    refundPercentage = 0.9; // 90% refund
  } else if (hoursUntilPickup >= 12) {
    refundPercentage = 0.75; // 75% refund
  } else if (hoursUntilPickup >= 6) {
    refundPercentage = 0.5; // 50% refund
  } else if (hoursUntilPickup >= 2) {
    refundPercentage = 0.25; // 25% refund
  } else {
    refundPercentage = 0; // No refund
  }
  
  const refundAmount = this.pricing.totalAmount * refundPercentage;
  const cancellationFee = this.pricing.totalAmount - refundAmount;
  
  return {
    refundAmount: Math.round(refundAmount),
    cancellationFee: Math.round(cancellationFee),
    refundPercentage: refundPercentage * 100
  };
};

// Instance method to add extra charges
bookingSchema.methods.addExtraCharge = function(type, amount, description) {
  this.pricing.extraCharges.push({
    type,
    amount,
    description,
    addedAt: new Date()
  });
  
  return this.save();
};

// Instance method to update status
bookingSchema.methods.updateStatus = function(newStatus, updatedBy) {
  this.status = newStatus;
  
  // Log status change
  this.adminNotes.push({
    note: `Status changed to ${newStatus}`,
    addedBy: updatedBy,
    addedAt: new Date()
  });
  
  return this.save();
};

// Instance method to add message
bookingSchema.methods.addMessage = function(senderId, message, messageType = 'text', attachments = []) {
  this.messages.push({
    sender: senderId,
    message,
    messageType,
    attachments,
    timestamp: new Date()
  });
  
  return this.save();
};

// Static method to get booking statistics
bookingSchema.statics.getBookingStats = async function(filters = {}) {
  const pipeline = [
    { $match: filters },
    {
      $group: {
        _id: null,
        totalBookings: { $sum: 1 },
        totalRevenue: { $sum: '$pricing.totalAmount' },
        avgBookingValue: { $avg: '$pricing.totalAmount' },
        completedBookings: {
          $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
        },
        cancelledBookings: {
          $sum: { $cond: [{ $eq: ['$status', 'cancelled'] }, 1, 0] }
        }
      }
    }
  ];
  
  const stats = await this.aggregate(pipeline);
  return stats.length > 0 ? stats[0] : {
    totalBookings: 0,
    totalRevenue: 0,
    avgBookingValue: 0,
    completedBookings: 0,
    cancelledBookings: 0
  };
};

// Static method to check vehicle availability
bookingSchema.statics.checkVehicleAvailability = async function(vehicleId, startDate, endDate, excludeBookingId = null) {
  const query = {
    vehicle: vehicleId,
    status: { $nin: ['cancelled', 'completed'] },
    $or: [
      {
        pickupDate: { $lt: endDate },
        dropoffDate: { $gt: startDate }
      }
    ]
  };
  
  if (excludeBookingId) {
    query._id = { $ne: excludeBookingId };
  }
  
  const conflictingBookings = await this.find(query);
  return conflictingBookings.length === 0;
};

// Static method to get revenue by period
bookingSchema.statics.getRevenueByPeriod = async function(period = 'month', year = new Date().getFullYear()) {
  let groupBy;
  
  switch (period) {
    case 'day':
      groupBy = { $dayOfYear: '$createdAt' };
      break;
    case 'week':
      groupBy = { $week: '$createdAt' };
      break;
    case 'month':
      groupBy = { $month: '$createdAt' };
      break;
    case 'year':
      groupBy = { $year: '$createdAt' };
      break;
    default:
      groupBy = { $month: '$createdAt' };
  }
  
  const pipeline = [
    {
      $match: {
        status: 'completed',
        createdAt: {
          $gte: new Date(year, 0, 1),
          $lt: new Date(year + 1, 0, 1)
        }
      }
    },
    {
      $group: {
        _id: groupBy,
        revenue: { $sum: '$pricing.totalAmount' },
        bookings: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } }
  ];
  
  return await this.aggregate(pipeline);
};

module.exports = mongoose.model('Booking', bookingSchema);
