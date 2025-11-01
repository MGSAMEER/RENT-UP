const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

const userSchema = new mongoose.Schema({
  // Basic Information
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
    maxlength: [30, 'First name cannot exceed 30 characters']
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true,
    maxlength: [30, 'Last name cannot exceed 30 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email']
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    unique: true,
    match: [/^[\+]?[1-9][\d]{0,15}$/, 'Please provide a valid phone number']
  },
  password: {
    type: String,
    required: function() {
      return !this.socialLogin;
    },
    minlength: [8, 'Password must be at least 8 characters'],
    select: false
  },
  
  // Profile Information
  avatar: {
    type: String,
    default: ''
  },
  dateOfBirth: {
    type: Date,
    required: [true, 'Date of birth is required']
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'other'],
    required: [true, 'Gender is required']
  },
  
  // Address Information
  address: {
    street: {
      type: String,
      required: [true, 'Street address is required']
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
      latitude: Number,
      longitude: Number
    }
  },
  
  // Account Status
  role: {
    type: String,
    enum: ['user', 'admin', 'staff'],
    default: 'user'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isBanned: {
    type: Boolean,
    default: false
  },
  banReason: {
    type: String,
    default: ''
  },
  
  // Verification
  isEmailVerified: {
    type: Boolean,
    default: false
  },
  isPhoneVerified: {
    type: Boolean,
    default: false
  },
  emailVerificationToken: String,
  emailVerificationExpires: Date,
  
  // OTP for phone verification
  phoneOTP: {
    type: String,
    select: false
  },
  phoneOTPExpires: {
    type: Date,
    select: false
  },
  
  // Password Reset
  passwordResetToken: String,
  passwordResetExpires: Date,
  
  // Social Login
  socialLogin: {
    google: {
      id: String,
      email: String
    },
    apple: {
      id: String,
      email: String
    }
  },
  
  // KYC (Know Your Customer)
  kyc: {
    status: {
      type: String,
      enum: ['pending', 'submitted', 'approved', 'rejected'],
      default: 'pending'
    },
    documents: [{
      type: {
        type: String,
        enum: ['driving_license', 'passport', 'national_id', 'voter_id'],
        required: true
      },
      number: {
        type: String,
        required: true
      },
      frontImage: {
        type: String,
        required: true
      },
      backImage: {
        type: String
      },
      expiryDate: {
        type: Date,
        required: true
      },
      issuedDate: {
        type: Date,
        required: true
      },
      issuingAuthority: {
        type: String,
        required: true
      },
      status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending'
      },
      rejectionReason: String,
      uploadedAt: {
        type: Date,
        default: Date.now
      }
    }],
    submittedAt: Date,
    approvedAt: Date,
    rejectedAt: Date,
    rejectionReason: String,
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  
  // Driving License Information
  drivingLicense: {
    number: String,
    expiryDate: Date,
    issuedDate: Date,
    licenseType: {
      type: String,
      enum: ['LMV', 'HMV', 'MCWG', 'MCWOG', 'TRANS']
    },
    issuingState: String,
    isVerified: {
      type: Boolean,
      default: false
    }
  },
  
  // Preferences
  preferences: {
    notifications: {
      email: {
        type: Boolean,
        default: true
      },
      sms: {
        type: Boolean,
        default: true
      },
      push: {
        type: Boolean,
        default: true
      },
      inApp: {
        type: Boolean,
        default: true
      }
    },
    language: {
      type: String,
      default: 'en'
    },
    currency: {
      type: String,
      default: 'INR'
    },
    theme: {
      type: String,
      enum: ['light', 'dark', 'auto'],
      default: 'auto'
    }
  },
  
  // Favorites
  favoriteVehicles: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vehicle'
  }],
  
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
  
  // Activity Tracking
  lastLoginAt: Date,
  lastLoginIP: String,
  loginHistory: [{
    ip: String,
    userAgent: String,
    timestamp: {
      type: Date,
      default: Date.now
    },
    location: {
      city: String,
      country: String,
      coordinates: {
        latitude: Number,
        longitude: Number
      }
    }
  }],
  
  // Security
  twoFactorAuth: {
    enabled: {
      type: Boolean,
      default: false
    },
    secret: String,
    backupCodes: [String],
    lastUsedAt: Date
  },
  
  // Referral System
  referralCode: {
    type: String,
    unique: true,
    sparse: true
  },
  referredBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  referralCount: {
    type: Number,
    default: 0
  },
  
  // Wallet
  wallet: {
    balance: {
      type: Number,
      default: 0,
      min: 0
    },
    transactions: [{
      type: {
        type: String,
        enum: ['credit', 'debit', 'refund', 'bonus'],
        required: true
      },
      amount: {
        type: Number,
        required: true
      },
      description: String,
      reference: String,
      timestamp: {
        type: Date,
        default: Date.now
      }
    }]
  },
  
  // Statistics
  stats: {
    totalBookings: {
      type: Number,
      default: 0
    },
    totalAmountSpent: {
      type: Number,
      default: 0
    },
    totalDistanceTraveled: {
      type: Number,
      default: 0
    },
    favoriteVehicleType: String,
    averageRatingGiven: {
      type: Number,
      default: 0
    }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for performance
userSchema.index({ email: 1 });
userSchema.index({ phone: 1 });
userSchema.index({ referralCode: 1 });
userSchema.index({ 'kyc.status': 1 });
userSchema.index({ role: 1 });
userSchema.index({ isActive: 1 });

// Virtual for full name
userSchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

// Virtual for age
userSchema.virtual('age').get(function() {
  if (!this.dateOfBirth) return null;
  const today = new Date();
  const birthDate = new Date(this.dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
});

// Virtual for KYC completion percentage
userSchema.virtual('kycCompletionPercentage').get(function() {
  if (!this.kyc || !this.kyc.documents || this.kyc.documents.length === 0) {
    return 0;
  }
  
  const totalSteps = 3; // documents, driving license, verification
  let completedSteps = 0;
  
  if (this.kyc.documents.length > 0) completedSteps++;
  if (this.drivingLicense && this.drivingLicense.number) completedSteps++;
  if (this.kyc.status === 'approved') completedSteps++;
  
  return Math.round((completedSteps / totalSteps) * 100);
});

// Pre-save middleware to hash password
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Pre-save middleware to generate referral code
userSchema.pre('save', function(next) {
  if (!this.referralCode && this.isNew) {
    this.referralCode = this.generateReferralCode();
  }
  next();
});

// Instance method to check password
userSchema.methods.comparePassword = async function(candidatePassword) {
  if (!this.password) return false;
  return await bcrypt.compare(candidatePassword, this.password);
};

// Instance method to generate referral code
userSchema.methods.generateReferralCode = function() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

// Instance method to generate password reset token
userSchema.methods.generatePasswordResetToken = function() {
  const resetToken = crypto.randomBytes(32).toString('hex');
  this.passwordResetToken = crypto.createHash('sha256').update(resetToken).digest('hex');
  this.passwordResetExpires = Date.now() + 10 * 60 * 1000; // 10 minutes
  return resetToken;
};

// Instance method to generate email verification token
userSchema.methods.generateEmailVerificationToken = function() {
  const verificationToken = crypto.randomBytes(32).toString('hex');
  this.emailVerificationToken = crypto.createHash('sha256').update(verificationToken).digest('hex');
  this.emailVerificationExpires = Date.now() + 24 * 60 * 60 * 1000; // 24 hours
  return verificationToken;
};

// Instance method to generate phone OTP
userSchema.methods.generatePhoneOTP = function() {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  this.phoneOTP = crypto.createHash('sha256').update(otp).digest('hex');
  this.phoneOTPExpires = Date.now() + 5 * 60 * 1000; // 5 minutes
  return otp;
};

// Instance method to verify phone OTP
userSchema.methods.verifyPhoneOTP = function(otp) {
  if (!this.phoneOTP || !this.phoneOTPExpires) return false;
  if (Date.now() > this.phoneOTPExpires) return false;
  
  const hashedOTP = crypto.createHash('sha256').update(otp).digest('hex');
  return hashedOTP === this.phoneOTP;
};

// Instance method to update wallet balance
userSchema.methods.updateWalletBalance = function(amount, type, description, reference) {
  if (type === 'credit') {
    this.wallet.balance += amount;
  } else if (type === 'debit') {
    if (this.wallet.balance < amount) {
      throw new Error('Insufficient wallet balance');
    }
    this.wallet.balance -= amount;
  }
  
  this.wallet.transactions.push({
    type,
    amount,
    description,
    reference
  });
};

// Instance method to add to favorites
userSchema.methods.addToFavorites = function(vehicleId) {
  if (!this.favoriteVehicles.includes(vehicleId)) {
    this.favoriteVehicles.push(vehicleId);
  }
};

// Instance method to remove from favorites
userSchema.methods.removeFromFavorites = function(vehicleId) {
  this.favoriteVehicles = this.favoriteVehicles.filter(
    fav => fav.toString() !== vehicleId.toString()
  );
};

// Instance method to calculate average rating
userSchema.methods.calculateAverageRating = async function() {
  const Review = mongoose.model('Review');
  const stats = await Review.aggregate([
    { $match: { reviewedUser: this._id } },
    {
      $group: {
        _id: null,
        averageRating: { $avg: '$rating' },
        totalRatings: { $sum: 1 }
      }
    }
  ]);
  
  if (stats.length > 0) {
    this.averageRating = Math.round(stats[0].averageRating * 10) / 10;
    this.totalRatings = stats[0].totalRatings;
  } else {
    this.averageRating = 0;
    this.totalRatings = 0;
  }
};

// Static method to find by email or phone
userSchema.statics.findByEmailOrPhone = function(identifier) {
  return this.findOne({
    $or: [
      { email: identifier },
      { phone: identifier }
    ]
  });
};

// Static method to get user statistics
userSchema.statics.getUserStats = async function(userId) {
  const Booking = mongoose.model('Booking');
  const stats = await Booking.aggregate([
    { $match: { user: mongoose.Types.ObjectId(userId), status: 'completed' } },
    {
      $group: {
        _id: null,
        totalBookings: { $sum: 1 },
        totalAmountSpent: { $sum: '$totalAmount' },
        totalDistanceTraveled: { $sum: '$distanceTraveled' }
      }
    }
  ]);
  
  return stats.length > 0 ? stats[0] : {
    totalBookings: 0,
    totalAmountSpent: 0,
    totalDistanceTraveled: 0
  };
};

module.exports = mongoose.model('User', userSchema);
