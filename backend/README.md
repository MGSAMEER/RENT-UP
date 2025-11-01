# 🚀 RENTup Backend API

A comprehensive Node.js/Express.js backend for the RENTup vehicle rental platform.

## 📦 What's Included

### 🏗️ **Core Infrastructure**
- **Express.js Server** with security middleware
- **MongoDB** database with Mongoose ODM
- **JWT Authentication** with role-based access control
- **Socket.IO** for real-time features
- **Redis** for session management and caching
- **Winston** logging system

### 🔐 **Security Features**
- Helmet.js security headers
- Rate limiting (API and auth endpoints)
- Input validation with Joi
- XSS protection
- Data sanitization
- CORS configuration

### 📊 **Database Models**
- **User Model** - Complete user management with KYC
- **Vehicle Model** - Comprehensive vehicle data
- **Booking Model** - Full booking lifecycle
- **Payment Model** - Payment processing & tracking
- **Review Model** - Ratings and reviews
- **PromoCode Model** - Discount management

### 🛣️ **API Routes**
- `/api/auth` - Authentication (register, login, OTP)
- `/api/users` - User profile and management
- `/api/vehicles` - Vehicle search, CRUD operations
- `/api/bookings` - Booking management
- `/api/payments` - Payment processing
- `/api/admin` - Admin dashboard and management
- `/api/reviews` - Review system
- `/api/upload` - File upload handling
- `/api/notifications` - Notification system

### 🎯 **Key Features**
- **Advanced Vehicle Search** with filters and geolocation
- **Real-time Availability** checking
- **Dynamic Pricing** calculation
- **Payment Integration** (Razorpay, Stripe, PayPal)
- **KYC Verification** system
- **Email & SMS** notifications
- **OTP Verification** for phone numbers
- **Admin Dashboard** with analytics

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Environment Setup
```bash
# Copy environment template
cp .env.example .env
```

Edit `.env` file with your configuration:
```env
# Database
MONGODB_URI=mongodb://localhost:27017/rentup
REDIS_URL=redis://localhost:6379

# JWT
JWT_SECRET=your-super-secret-jwt-key-here

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Payment Gateways
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-key-secret

# Google Maps
GOOGLE_MAPS_API_KEY=your-google-maps-api-key
```

### 3. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# On Windows (if MongoDB is installed)
mongod

# On macOS with Homebrew
brew services start mongodb-community

# On Linux
sudo systemctl start mongod
```

### 4. Seed Database (Optional)
```bash
npm run seed
```

This creates sample data including:
- Admin user: `admin@rentup.com` / `admin123`
- Regular user: `john@example.com` / `user123`
- Sample vehicles and promo codes

### 5. Start the Server
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:5000`

## 📋 API Documentation

### Authentication Endpoints
```bash
POST /api/auth/register     # User registration
POST /api/auth/login        # User login
POST /api/auth/verify-otp   # OTP verification
POST /api/auth/reset-password # Password reset
```

### Vehicle Endpoints
```bash
GET  /api/vehicles          # Search vehicles with filters
GET  /api/vehicles/:id      # Get vehicle details
GET  /api/vehicles/popular  # Get popular vehicles
GET  /api/vehicles/nearby   # Get nearby vehicles
POST /api/vehicles          # Create new vehicle (Auth)
PUT  /api/vehicles/:id      # Update vehicle (Auth)
```

### Example Vehicle Search
```bash
GET /api/vehicles?location={"city":"Mumbai"}&vehicleType=car&priceRange={"min":100,"max":500}&page=1&limit=10
```

## 🧪 Testing the API

### Health Check
```bash
curl http://localhost:5000/health
```

### Register a User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "email": "test@example.com",
    "phone": "+919876543212",
    "password": "password123",
    "dateOfBirth": "1995-01-01",
    "gender": "male",
    "address": {
      "street": "123 Test St",
      "city": "Mumbai",
      "state": "Maharashtra",
      "country": "India",
      "zipCode": "400001"
    }
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "identifier": "admin@rentup.com",
    "password": "admin123"
  }'
```

### Get Vehicles
```bash
curl http://localhost:5000/api/vehicles?limit=5
```

## 📁 Project Structure

```
backend/
├── config/           # Configuration files
├── controllers/      # Route controllers
├── middleware/       # Custom middleware
├── models/          # Database models
├── routes/          # API routes
├── scripts/         # Utility scripts
├── utils/           # Helper functions
├── uploads/         # File uploads (local)
├── logs/            # Log files
├── server.js        # Main server file
├── package.json     # Dependencies
└── .env.example     # Environment template
```

## 🔧 Available Scripts

```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
npm run seed       # Seed database with sample data
npm test           # Run tests (when implemented)
```

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check MONGODB_URI in .env file

2. **Redis Connection Error**
   - Install and start Redis server
   - Check REDIS_URL in .env file

3. **Email Not Sending**
   - Configure email credentials in .env
   - For Gmail, use App Password instead of regular password

4. **JWT Errors**
   - Ensure JWT_SECRET is set in .env
   - Check token format in Authorization header

## 🔗 Integration Points

This backend is designed to work with:
- **React.js Frontend** (User interface)
- **React.js Admin Panel** (Admin dashboard)
- **React Native Mobile App** (Mobile application)

## 📝 Next Steps

After setting up the backend:

1. **Frontend Development** - Create React.js user interface
2. **Admin Panel** - Build admin dashboard
3. **Payment Integration** - Configure payment gateways
4. **Email Templates** - Customize email designs
5. **Mobile App** - Develop React Native app
6. **Testing** - Add comprehensive tests
7. **Deployment** - Deploy to production

## 🆘 Support

For issues and questions:
- Check the logs in `logs/` directory
- Review the API documentation
- Ensure all environment variables are properly set

---

**Built with ❤️ for the RENTup Vehicle Rental Platform**
