const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('../models/User');
const Vehicle = require('../models/Vehicle');
const PromoCode = require('../models/PromoCode');

// Connect to database
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB Connected for seeding');
  } catch (error) {
    console.error('Database connection failed:', error);
    process.exit(1);
  }
};

// Sample data
const sampleUsers = [
  {
    firstName: 'Admin',
    lastName: 'User',
    email: 'admin@rentup.com',
    phone: '+919876543210',
    password: 'admin123',
    dateOfBirth: new Date('1990-01-01'),
    gender: 'male',
    address: {
      street: '123 Admin Street',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      zipCode: '400001'
    },
    role: 'admin',
    isEmailVerified: true,
    isPhoneVerified: true
  },
  {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    phone: '+919876543211',
    password: 'user123',
    dateOfBirth: new Date('1992-05-15'),
    gender: 'male',
    address: {
      street: '456 User Street',
      city: 'Delhi',
      state: 'Delhi',
      country: 'India',
      zipCode: '110001'
    },
    role: 'user',
    isEmailVerified: true,
    isPhoneVerified: true
  }
];

const sampleVehicles = [
  {
    name: 'Maruti Swift Dzire',
    brand: 'Maruti',
    model: 'Swift Dzire',
    year: 2022,
    color: 'White',
    vehicleType: 'car',
    subType: 'sedan',
    fuelType: 'petrol',
    transmission: 'manual',
    seatingCapacity: 5,
    engineCapacity: 1197,
    mileage: 22,
    registrationNumber: 'MH01AB1234',
    chassisNumber: 'CHASSIS001',
    engineNumber: 'ENGINE001',
    pricing: {
      hourly: 200,
      daily: 2000,
      weekly: 12000,
      monthly: 45000,
      securityDeposit: 5000
    },
    location: {
      address: 'Bandra West, Mumbai',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      zipCode: '400050',
      coordinates: {
        latitude: 19.0596,
        longitude: 72.8295
      }
    },
    features: ['ac', 'music_system', 'power_steering', 'power_windows'],
    description: 'Well-maintained Maruti Swift Dzire perfect for city drives',
    insurance: {
      provider: 'HDFC ERGO',
      policyNumber: 'POL001',
      expiryDate: new Date('2024-12-31'),
      coverage: 'Comprehensive'
    },
    documents: {
      registration: 'reg_doc_url',
      insurance: 'ins_doc_url'
    },
    fuelCapacity: 37,
    verificationStatus: 'verified'
  },
  {
    name: 'Honda City',
    brand: 'Honda',
    model: 'City',
    year: 2023,
    color: 'Silver',
    vehicleType: 'car',
    subType: 'sedan',
    fuelType: 'petrol',
    transmission: 'automatic',
    seatingCapacity: 5,
    engineCapacity: 1498,
    mileage: 18,
    registrationNumber: 'DL03CD5678',
    chassisNumber: 'CHASSIS002',
    engineNumber: 'ENGINE002',
    pricing: {
      hourly: 300,
      daily: 2800,
      weekly: 18000,
      monthly: 65000,
      securityDeposit: 8000
    },
    location: {
      address: 'Connaught Place, Delhi',
      city: 'Delhi',
      state: 'Delhi',
      country: 'India',
      zipCode: '110001',
      coordinates: {
        latitude: 28.6315,
        longitude: 77.2167
      }
    },
    features: ['ac', 'music_system', 'bluetooth', 'power_steering', 'power_windows', 'sunroof'],
    description: 'Premium Honda City with automatic transmission',
    insurance: {
      provider: 'ICICI Lombard',
      policyNumber: 'POL002',
      expiryDate: new Date('2024-12-31'),
      coverage: 'Comprehensive'
    },
    documents: {
      registration: 'reg_doc_url',
      insurance: 'ins_doc_url'
    },
    fuelCapacity: 40,
    verificationStatus: 'verified'
  }
];

const samplePromoCodes = [
  {
    code: 'WELCOME10',
    name: 'Welcome Offer',
    description: '10% off on your first booking',
    discountType: 'percentage',
    discountValue: 10,
    maxDiscountAmount: 500,
    minOrderAmount: 1000,
    validFrom: new Date(),
    validUntil: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days
    usageLimit: {
      total: 1000,
      perUser: 1
    },
    conditions: {
      userTypes: ['new']
    },
    campaign: {
      name: 'Welcome Campaign',
      type: 'first_booking'
    }
  },
  {
    code: 'SAVE20',
    name: 'Big Save',
    description: '₹200 off on bookings above ₹2000',
    discountType: 'fixed',
    discountValue: 200,
    minOrderAmount: 2000,
    validFrom: new Date(),
    validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
    usageLimit: {
      total: 500,
      perUser: 3
    },
    campaign: {
      name: 'Save Campaign',
      type: 'seasonal'
    }
  }
];

// Seed function
const seedDB = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Vehicle.deleteMany({});
    await PromoCode.deleteMany({});
    
    console.log('Cleared existing data');

    // Create admin user first
    const adminUser = await User.create(sampleUsers[0]);
    console.log('Created admin user');

    // Create regular user
    const regularUser = await User.create(sampleUsers[1]);
    console.log('Created regular user');

    // Create vehicles with the admin as owner
    const vehiclesWithOwner = sampleVehicles.map(vehicle => ({
      ...vehicle,
      owner: adminUser._id
    }));

    await Vehicle.create(vehiclesWithOwner);
    console.log('Created sample vehicles');

    // Create promo codes with admin as creator
    const promoCodesWithCreator = samplePromoCodes.map(promo => ({
      ...promo,
      createdBy: adminUser._id
    }));

    await PromoCode.create(promoCodesWithCreator);
    console.log('Created sample promo codes');

    console.log('✅ Database seeded successfully!');
    console.log('\n📧 Admin Login:');
    console.log('Email: admin@rentup.com');
    console.log('Password: admin123');
    console.log('\n👤 User Login:');
    console.log('Email: john@example.com');
    console.log('Password: user123');

  } catch (error) {
    console.error('❌ Seeding failed:', error);
  } finally {
    process.exit();
  }
};

// Run seeding
const runSeed = async () => {
  await connectDB();
  await seedDB();
};

// Check if script is run directly
if (require.main === module) {
  runSeed();
}

module.exports = { seedDB, connectDB };
