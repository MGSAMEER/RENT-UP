const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  // Basic Information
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
  booking: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
    required: [true, 'Booking is required']
  },
  
  // Ratings
  rating: {
    type: Number,
    required: [true, 'Rating is required'],
    min: 1,
    max: 5
  },
  userRating: {
    behavior: {
      type: Number,
      min: 1,
      max: 5
    },
    punctuality: {
      type: Number,
      min: 1,
      max: 5
    },
    communication: {
      type: Number,
      min: 1,
      max: 5
    }
  },
  
  // Comments
  comment: {
    type: String,
    maxlength: [500, 'Comment cannot exceed 500 characters']
  },
  
  // Images
  images: [{
    url: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],

  // Review Type
  type: {
    type: String,
    enum: ['vehicle', 'service', 'overall'],
    default: 'vehicle'
  },

  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for performance
reviewSchema.index({ user: 1 });
reviewSchema.index({ vehicle: 1 });
reviewSchema.index({ booking: 1 });
reviewSchema.index({ type: 1 });
reviewSchema.index({ createdAt: -1 });

// Pre-save middleware to calculate overall rating
reviewSchema.pre('save', function(next) {
  if (!this.rating && this.userRating) {
    const { behavior, punctuality, communication } = this.userRating;
    const total = [behavior, punctuality, communication].filter(Boolean).length;
    this.rating = total ? (
      (behavior || 0) + (punctuality || 0) + (communication || 0)
    ) / total : 0;
  }
  next();
});

// Virtual for summary
reviewSchema.virtual('summary').get(function() {
  return {
    id: this._id,
    rating: this.rating,
    comment: this.comment,
    user: this.user,
    vehicle: this.vehicle,
    createdAt: this.createdAt
  };
});

// Instance method to add image
reviewSchema.methods.addImage = function(url) {
  this.images.push({ url });
  return this.save();
};

// Static method to get average ratings
reviewSchema.statics.getAverageRatings = async function(vehicleId) {
  const result = await this.aggregate([
    { $match: { vehicle: mongoose.Types.ObjectId(vehicleId) } },
    {
      $group: {
        _id: '$vehicle',
        averageRating: { $avg: '$rating' },
        count: { $sum: 1 }
      }
    }
  ]);

  return result.length > 0 ? result[0] : { averageRating: 0, count: 0 };
};

module.exports = mongoose.model('Review', reviewSchema);

