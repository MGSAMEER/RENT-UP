const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  // Basic Information
  paymentId: {
    type: String,
    unique: true,
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User is required']
  },
  booking: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
    required: [true, 'Booking is required']
  },
  
  // Payment Details
  amount: {
    type: Number,
    required: [true, 'Amount is required'],
    min: [0, 'Amount must be positive']
  },
  currency: {
    type: String,
    default: 'INR',
    enum: ['INR', 'USD', 'EUR', 'GBP']
  },
  
  // Payment Method
  method: {
    type: String,
    enum: ['razorpay', 'stripe', 'paypal', 'wallet', 'cash', 'bank_transfer'],
    required: [true, 'Payment method is required']
  },
  
  // Payment Status
  status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed', 'cancelled', 'refunded', 'partially_refunded'],
    default: 'pending'
  },
  
  // Payment Type
  type: {
    type: String,
    enum: ['booking', 'security_deposit', 'refund', 'extra_charges', 'penalty'],
    required: [true, 'Payment type is required']
  },
  
  // Gateway Information
  gateway: {
    provider: {
      type: String,
      enum: ['razorpay', 'stripe', 'paypal', 'wallet', 'manual'],
      required: [true, 'Gateway provider is required']
    },
    transactionId: String,
    orderId: String,
    paymentMethodId: String,
    signature: String,
    receipt: String,
    gatewayResponse: mongoose.Schema.Types.Mixed,
    webhookData: mongoose.Schema.Types.Mixed
  },
  
  // Razorpay Specific
  razorpay: {
    orderId: String,
    paymentId: String,
    signature: String,
    method: String,
    bank: String,
    wallet: String,
    vpa: String,
    cardId: String,
    acquirerData: mongoose.Schema.Types.Mixed
  },
  
  // Stripe Specific
  stripe: {
    paymentIntentId: String,
    clientSecret: String,
    paymentMethodId: String,
    setupIntentId: String,
    chargeId: String,
    customerId: String,
    invoiceId: String
  },
  
  // PayPal Specific
  paypal: {
    orderId: String,
    captureId: String,
    payerId: String,
    facilitatorAccessToken: String,
    authorizationId: String
  },
  
  // Wallet Transaction
  wallet: {
    previousBalance: Number,
    newBalance: Number,
    transactionRef: String
  },
  
  // Bank Transfer
  bankTransfer: {
    bankName: String,
    accountNumber: String,
    ifscCode: String,
    transactionRef: String,
    utrNumber: String,
    verificationStatus: {
      type: String,
      enum: ['pending', 'verified', 'failed'],
      default: 'pending'
    }
  },
  
  // Refund Information
  refund: {
    refundId: String,
    refundAmount: Number,
    refundReason: String,
    refundStatus: {
      type: String,
      enum: ['pending', 'processing', 'completed', 'failed'],
      default: 'pending'
    },
    refundDate: Date,
    refundReference: String,
    refundGatewayResponse: mongoose.Schema.Types.Mixed,
    processedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  
  // Dispute Information
  dispute: {
    isDisputed: {
      type: Boolean,
      default: false
    },
    disputeId: String,
    disputeReason: String,
    disputeDate: Date,
    disputeStatus: {
      type: String,
      enum: ['open', 'under_review', 'won', 'lost', 'closed']
    },
    evidence: [{
      type: String,
      document: String,
      uploadedAt: Date
    }],
    resolution: String,
    resolvedAt: Date,
    resolvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  
  // Processing Details
  processing: {
    attempts: {
      type: Number,
      default: 0
    },
    lastAttemptAt: Date,
    nextRetryAt: Date,
    failureReason: String,
    processingTime: Number, // in milliseconds
    webhookReceived: {
      type: Boolean,
      default: false
    },
    webhookReceivedAt: Date
  },
  
  // Customer Information
  customer: {
    name: String,
    email: String,
    phone: String,
    address: {
      line1: String,
      line2: String,
      city: String,
      state: String,
      zipCode: String,
      country: String
    }
  },
  
  // Device Information
  device: {
    userAgent: String,
    ipAddress: String,
    platform: String,
    browser: String,
    fingerprint: String
  },
  
  // Fees and Charges
  fees: {
    gatewayFee: {
      type: Number,
      default: 0
    },
    processingFee: {
      type: Number,
      default: 0
    },
    convenienceFee: {
      type: Number,
      default: 0
    },
    totalFees: {
      type: Number,
      default: 0
    }
  },
  
  // Metadata
  metadata: {
    campaignId: String,
    affiliateId: String,
    promoCode: String,
    discountAmount: Number,
    notes: String,
    tags: [String]
  },
  
  // Settlement Information
  settlement: {
    settled: {
      type: Boolean,
      default: false
    },
    settlementDate: Date,
    settlementAmount: Number,
    settlementId: String,
    settlementUtr: String
  },
  
  // Timestamps
  initiatedAt: {
    type: Date,
    default: Date.now
  },
  completedAt: Date,
  cancelledAt: Date,
  failedAt: Date,
  
  // Expiry
  expiresAt: Date,
  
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
  }]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for performance
paymentSchema.index({ paymentId: 1 });
paymentSchema.index({ user: 1 });
paymentSchema.index({ booking: 1 });
paymentSchema.index({ status: 1 });
paymentSchema.index({ method: 1 });
paymentSchema.index({ type: 1 });
paymentSchema.index({ 'gateway.transactionId': 1 });
paymentSchema.index({ 'razorpay.orderId': 1 });
paymentSchema.index({ 'stripe.paymentIntentId': 1 });
paymentSchema.index({ createdAt: -1 });
paymentSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// Virtual for net amount
paymentSchema.virtual('netAmount').get(function() {
  return this.amount - (this.fees.totalFees || 0);
});

// Virtual for payment summary
paymentSchema.virtual('summary').get(function() {
  return {
    id: this.paymentId,
    amount: this.amount,
    currency: this.currency,
    status: this.status,
    method: this.method,
    type: this.type,
    createdAt: this.createdAt
  };
});

// Pre-save middleware to generate payment ID
paymentSchema.pre('save', function(next) {
  if (!this.paymentId) {
    this.paymentId = this.generatePaymentId();
  }
  
  // Calculate total fees
  if (this.fees) {
    this.fees.totalFees = (this.fees.gatewayFee || 0) + 
                         (this.fees.processingFee || 0) + 
                         (this.fees.convenienceFee || 0);
  }
  
  next();
});

// Instance method to generate payment ID
paymentSchema.methods.generatePaymentId = function() {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substr(2, 5);
  return `PAY${timestamp}${random}`.toUpperCase();
};

// Instance method to update status
paymentSchema.methods.updateStatus = function(newStatus, gatewayResponse = null) {
  this.status = newStatus;
  
  switch (newStatus) {
    case 'completed':
      this.completedAt = new Date();
      break;
    case 'failed':
      this.failedAt = new Date();
      break;
    case 'cancelled':
      this.cancelledAt = new Date();
      break;
  }
  
  if (gatewayResponse) {
    this.gateway.gatewayResponse = gatewayResponse;
  }
  
  return this.save();
};

// Instance method to process refund
paymentSchema.methods.processRefund = function(refundAmount, reason, processedBy) {
  this.refund = {
    refundAmount,
    refundReason: reason,
    refundStatus: 'pending',
    refundDate: new Date(),
    processedBy
  };
  
  if (refundAmount >= this.amount) {
    this.status = 'refunded';
  } else {
    this.status = 'partially_refunded';
  }
  
  return this.save();
};

// Instance method to add note
paymentSchema.methods.addNote = function(note, addedBy) {
  this.notes.push({
    note,
    addedBy,
    addedAt: new Date()
  });
  
  return this.save();
};

// Instance method to create dispute
paymentSchema.methods.createDispute = function(reason, evidence = []) {
  this.dispute = {
    isDisputed: true,
    disputeReason: reason,
    disputeDate: new Date(),
    disputeStatus: 'open',
    evidence
  };
  
  return this.save();
};

// Static method to get payment statistics
paymentSchema.statics.getPaymentStats = async function(filters = {}) {
  const pipeline = [
    { $match: filters },
    {
      $group: {
        _id: null,
        totalPayments: { $sum: 1 },
        totalAmount: { $sum: '$amount' },
        avgPaymentAmount: { $avg: '$amount' },
        successfulPayments: {
          $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
        },
        failedPayments: {
          $sum: { $cond: [{ $eq: ['$status', 'failed'] }, 1, 0] }
        },
        refundedPayments: {
          $sum: { $cond: [{ $in: ['$status', ['refunded', 'partially_refunded']] }, 1, 0] }
        }
      }
    }
  ];
  
  const stats = await this.aggregate(pipeline);
  return stats.length > 0 ? stats[0] : {
    totalPayments: 0,
    totalAmount: 0,
    avgPaymentAmount: 0,
    successfulPayments: 0,
    failedPayments: 0,
    refundedPayments: 0
  };
};

// Static method to get revenue by payment method
paymentSchema.statics.getRevenueByMethod = async function(startDate, endDate) {
  const pipeline = [
    {
      $match: {
        status: 'completed',
        createdAt: {
          $gte: startDate,
          $lte: endDate
        }
      }
    },
    {
      $group: {
        _id: '$method',
        totalAmount: { $sum: '$amount' },
        count: { $sum: 1 }
      }
    },
    { $sort: { totalAmount: -1 } }
  ];
  
  return await this.aggregate(pipeline);
};

// Static method to find payments requiring retry
paymentSchema.statics.findPaymentsForRetry = function() {
  return this.find({
    status: 'failed',
    'processing.attempts': { $lt: 3 },
    'processing.nextRetryAt': { $lte: new Date() }
  });
};

// Static method to get daily revenue
paymentSchema.statics.getDailyRevenue = async function(days = 30) {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  
  const pipeline = [
    {
      $match: {
        status: 'completed',
        createdAt: { $gte: startDate }
      }
    },
    {
      $group: {
        _id: {
          year: { $year: '$createdAt' },
          month: { $month: '$createdAt' },
          day: { $dayOfMonth: '$createdAt' }
        },
        revenue: { $sum: '$amount' },
        count: { $sum: 1 }
      }
    },
    { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 } }
  ];
  
  return await this.aggregate(pipeline);
};

module.exports = mongoose.model('Payment', paymentSchema);
