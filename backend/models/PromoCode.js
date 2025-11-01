const mongoose = require('mongoose');

const promoCodeSchema = new mongoose.Schema({
  // Basic Information
  code: {
    type: String,
    required: [true, 'Promo code is required'],
    unique: true,
    uppercase: true,
    trim: true,
    maxlength: [20, 'Promo code cannot exceed 20 characters']
  },
  name: {
    type: String,
    required: [true, 'Promo name is required'],
    trim: true
  },
  description: {
    type: String,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  
  // Discount Configuration
  discountType: {
    type: String,
    enum: ['percentage', 'fixed', 'free_shipping', 'buy_x_get_y'],
    required: [true, 'Discount type is required']
  },
  discountValue: {
    type: Number,
    required: [true, 'Discount value is required'],
    min: [0, 'Discount value must be positive']
  },
  maxDiscountAmount: {
    type: Number,
    min: [0, 'Max discount amount must be positive']
  },
  minOrderAmount: {
    type: Number,
    default: 0,
    min: [0, 'Min order amount must be positive']
  },
  
  // Validity Period
  validFrom: {
    type: Date,
    required: [true, 'Valid from date is required']
  },
  validUntil: {
    type: Date,
    required: [true, 'Valid until date is required']
  },
  
  // Usage Limits
  usageLimit: {
    total: {
      type: Number,
      default: null // null means unlimited
    },
    perUser: {
      type: Number,
      default: 1
    },
    perDay: {
      type: Number,
      default: null
    }
  },
  
  // Current Usage
  usage: {
    totalUsed: {
      type: Number,
      default: 0
    },
    todayUsed: {
      type: Number,
      default: 0
    },
    lastUsedDate: Date,
    users: [{
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      usedCount: {
        type: Number,
        default: 1
      },
      lastUsed: {
        type: Date,
        default: Date.now
      }
    }]
  },
  
  // Status
  isActive: {
    type: Boolean,
    default: true
  },
  isPaused: {
    type: Boolean,
    default: false
  },
  
  // Conditions and Restrictions
  conditions: {
    // Vehicle type restrictions
    vehicleTypes: [{
      type: String,
      enum: ['car', 'bike', 'scooter', 'suv', 'luxury', 'van', 'truck']
    }],
    
    // Location restrictions
    locations: [{
      city: String,
      state: String,
      country: String
    }],
    
    // User restrictions
    userTypes: [{
      type: String,
      enum: ['new', 'existing', 'premium']
    }],
    
    // Day of week restrictions
    daysOfWeek: [{
      type: Number,
      min: 0,
      max: 6 // 0 = Sunday, 6 = Saturday
    }],
    
    // Time restrictions
    timeRestrictions: {
      startTime: String, // HH:MM format
      endTime: String    // HH:MM format
    },
    
    // Minimum rental duration
    minRentalHours: {
      type: Number,
      default: 0
    },
    
    // Payment method restrictions
    paymentMethods: [{
      type: String,
      enum: ['razorpay', 'stripe', 'paypal', 'wallet', 'cash']
    }],
    
    // Booking amount range
    bookingAmountRange: {
      min: Number,
      max: Number
    }
  },
  
  // Campaign Information
  campaign: {
    name: String,
    type: {
      type: String,
      enum: ['seasonal', 'flash_sale', 'referral', 'loyalty', 'first_booking', 'bulk_booking']
    },
    priority: {
      type: Number,
      default: 0
    }
  },
  
  // Auto-apply Rules
  autoApply: {
    enabled: {
      type: Boolean,
      default: false
    },
    conditions: {
      firstBooking: Boolean,
      loyaltyLevel: String,
      referralCode: String,
      minimumAmount: Number
    }
  },
  
  // Combination Rules
  combinable: {
    withOtherPromos: {
      type: Boolean,
      default: false
    },
    withLoyaltyPoints: {
      type: Boolean,
      default: true
    },
    withReferralDiscount: {
      type: Boolean,
      default: false
    }
  },
  
  // Target Audience
  targetAudience: {
    userSegments: [{
      type: String,
      enum: ['all', 'new_users', 'frequent_users', 'premium_users', 'inactive_users']
    }],
    ageRange: {
      min: Number,
      max: Number
    },
    gender: {
      type: String,
      enum: ['all', 'male', 'female', 'other']
    },
    cities: [String],
    registrationDateRange: {
      from: Date,
      to: Date
    }
  },
  
  // Analytics
  analytics: {
    clicks: {
      type: Number,
      default: 0
    },
    views: {
      type: Number,
      default: 0
    },
    appliedCount: {
      type: Number,
      default: 0
    },
    successfulBookings: {
      type: Number,
      default: 0
    },
    totalRevenue: {
      type: Number,
      default: 0
    },
    totalDiscount: {
      type: Number,
      default: 0
    },
    conversionRate: {
      type: Number,
      default: 0
    }
  },
  
  // Creator and Approval
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Creator is required']
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  approvedAt: Date,
  
  // Notes and Comments
  notes: [{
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
  
  // Metadata
  metadata: {
    source: {
      type: String,
      enum: ['admin', 'api', 'bulk_import'],
      default: 'admin'
    },
    tags: [String],
    externalId: String
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for performance
promoCodeSchema.index({ code: 1 });
promoCodeSchema.index({ isActive: 1, isPaused: 1 });
promoCodeSchema.index({ validFrom: 1, validUntil: 1 });
promoCodeSchema.index({ 'campaign.type': 1 });
promoCodeSchema.index({ createdAt: -1 });

// Virtual for current status
promoCodeSchema.virtual('currentStatus').get(function() {
  const now = new Date();
  
  if (!this.isActive) return 'inactive';
  if (this.isPaused) return 'paused';
  if (now < this.validFrom) return 'upcoming';
  if (now > this.validUntil) return 'expired';
  if (this.usageLimit.total && this.usage.totalUsed >= this.usageLimit.total) return 'exhausted';
  
  return 'active';
});

// Virtual for usage percentage
promoCodeSchema.virtual('usagePercentage').get(function() {
  if (!this.usageLimit.total) return 0;
  return Math.round((this.usage.totalUsed / this.usageLimit.total) * 100);
});

// Virtual for days remaining
promoCodeSchema.virtual('daysRemaining').get(function() {
  const now = new Date();
  const validUntil = new Date(this.validUntil);
  const diffTime = validUntil - now;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
});

// Pre-save middleware to validate dates
promoCodeSchema.pre('save', function(next) {
  if (this.validFrom >= this.validUntil) {
    return next(new Error('Valid from date must be before valid until date'));
  }
  
  // Calculate conversion rate
  if (this.analytics.appliedCount > 0) {
    this.analytics.conversionRate = Math.round(
      (this.analytics.successfulBookings / this.analytics.appliedCount) * 100
    );
  }
  
  next();
});

// Instance method to check if promo is valid
promoCodeSchema.methods.isValid = function(userId = null, bookingDetails = {}) {
  const now = new Date();
  
  // Basic checks
  if (!this.isActive || this.isPaused) return { valid: false, reason: 'Promo code is not active' };
  if (now < this.validFrom) return { valid: false, reason: 'Promo code is not yet valid' };
  if (now > this.validUntil) return { valid: false, reason: 'Promo code has expired' };
  
  // Usage limit checks
  if (this.usageLimit.total && this.usage.totalUsed >= this.usageLimit.total) {
    return { valid: false, reason: 'Promo code usage limit exceeded' };
  }
  
  // Per user limit check
  if (userId && this.usageLimit.perUser) {
    const userUsage = this.usage.users.find(u => u.user.toString() === userId.toString());
    if (userUsage && userUsage.usedCount >= this.usageLimit.perUser) {
      return { valid: false, reason: 'You have already used this promo code maximum times' };
    }
  }
  
  // Daily limit check
  if (this.usageLimit.perDay) {
    const today = new Date();
    const lastUsed = this.usage.lastUsedDate;
    
    if (lastUsed && 
        lastUsed.toDateString() === today.toDateString() && 
        this.usage.todayUsed >= this.usageLimit.perDay) {
      return { valid: false, reason: 'Daily usage limit for this promo code exceeded' };
    }
  }
  
  // Minimum order amount check
  if (this.minOrderAmount && bookingDetails.amount < this.minOrderAmount) {
    return { valid: false, reason: `Minimum booking amount of ₹${this.minOrderAmount} required` };
  }
  
  // Vehicle type check
  if (this.conditions.vehicleTypes.length > 0 && bookingDetails.vehicleType) {
    if (!this.conditions.vehicleTypes.includes(bookingDetails.vehicleType)) {
      return { valid: false, reason: 'This promo code is not valid for selected vehicle type' };
    }
  }
  
  // Day of week check
  if (this.conditions.daysOfWeek.length > 0) {
    const dayOfWeek = now.getDay();
    if (!this.conditions.daysOfWeek.includes(dayOfWeek)) {
      return { valid: false, reason: 'This promo code is not valid for today' };
    }
  }
  
  return { valid: true };
};

// Instance method to calculate discount
promoCodeSchema.methods.calculateDiscount = function(amount) {
  let discountAmount = 0;
  
  switch (this.discountType) {
    case 'percentage':
      discountAmount = (amount * this.discountValue) / 100;
      break;
    case 'fixed':
      discountAmount = this.discountValue;
      break;
    case 'free_shipping':
      discountAmount = 0; // Handle separately
      break;
  }
  
  // Apply maximum discount limit
  if (this.maxDiscountAmount && discountAmount > this.maxDiscountAmount) {
    discountAmount = this.maxDiscountAmount;
  }
  
  // Ensure discount doesn't exceed order amount
  if (discountAmount > amount) {
    discountAmount = amount;
  }
  
  return Math.round(discountAmount);
};

// Instance method to apply promo code
promoCodeSchema.methods.applyPromoCode = function(userId, bookingAmount) {
  const validation = this.isValid(userId, { amount: bookingAmount });
  
  if (!validation.valid) {
    throw new Error(validation.reason);
  }
  
  const discountAmount = this.calculateDiscount(bookingAmount);
  
  // Update usage statistics
  this.usage.totalUsed += 1;
  this.usage.lastUsedDate = new Date();
  this.analytics.appliedCount += 1;
  
  // Update today's usage
  const today = new Date();
  if (!this.usage.lastUsedDate || this.usage.lastUsedDate.toDateString() !== today.toDateString()) {
    this.usage.todayUsed = 1;
  } else {
    this.usage.todayUsed += 1;
  }
  
  // Update user usage
  if (userId) {
    const userUsageIndex = this.usage.users.findIndex(u => u.user.toString() === userId.toString());
    
    if (userUsageIndex >= 0) {
      this.usage.users[userUsageIndex].usedCount += 1;
      this.usage.users[userUsageIndex].lastUsed = new Date();
    } else {
      this.usage.users.push({
        user: userId,
        usedCount: 1,
        lastUsed: new Date()
      });
    }
  }
  
  return {
    discountAmount,
    finalAmount: bookingAmount - discountAmount
  };
};

// Instance method to track successful booking
promoCodeSchema.methods.trackSuccessfulBooking = function(bookingAmount, discountAmount) {
  this.analytics.successfulBookings += 1;
  this.analytics.totalRevenue += bookingAmount;
  this.analytics.totalDiscount += discountAmount;
  
  // Recalculate conversion rate
  if (this.analytics.appliedCount > 0) {
    this.analytics.conversionRate = Math.round(
      (this.analytics.successfulBookings / this.analytics.appliedCount) * 100
    );
  }
  
  return this.save();
};

// Static method to find valid promo codes
promoCodeSchema.statics.findValidPromoCodes = function(filters = {}) {
  const now = new Date();
  
  return this.find({
    isActive: true,
    isPaused: false,
    validFrom: { $lte: now },
    validUntil: { $gte: now },
    $or: [
      { 'usageLimit.total': null },
      { $expr: { $lt: ['$usage.totalUsed', '$usageLimit.total'] } }
    ],
    ...filters
  });
};

// Static method to get promo code analytics
promoCodeSchema.statics.getPromoCodeAnalytics = async function(startDate, endDate) {
  const pipeline = [
    {
      $match: {
        createdAt: {
          $gte: startDate,
          $lte: endDate
        }
      }
    },
    {
      $group: {
        _id: null,
        totalPromoCodes: { $sum: 1 },
        activePromoCodes: {
          $sum: { $cond: [{ $eq: ['$isActive', true] }, 1, 0] }
        },
        totalUsage: { $sum: '$usage.totalUsed' },
        totalDiscount: { $sum: '$analytics.totalDiscount' },
        totalRevenue: { $sum: '$analytics.totalRevenue' },
        avgConversionRate: { $avg: '$analytics.conversionRate' }
      }
    }
  ];
  
  const result = await this.aggregate(pipeline);
  return result.length > 0 ? result[0] : {
    totalPromoCodes: 0,
    activePromoCodes: 0,
    totalUsage: 0,
    totalDiscount: 0,
    totalRevenue: 0,
    avgConversionRate: 0
  };
};

module.exports = mongoose.model('PromoCode', promoCodeSchema);
