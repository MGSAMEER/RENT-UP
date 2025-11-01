# 🚗 RENTup - Complete Vehicle Rental Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org/)
[![React Version](https://img.shields.io/badge/react-%3E%3D18.0.0-blue)](https://reactjs.org/)

> **A complete full-stack Vehicle Rental Website with Admin Panel, similar to Zoomcar/Revv**

## 🌟 Features

### 👥 User Features
- **Authentication & Security**
  - Email/Phone registration & login
  - OTP verification system
  - Social login (Google, Apple)
  - Complete password reset flow
  - KYC verification (Driving License/ID)

- **Vehicle Search & Booking**
  - Advanced search with filters (location, dates, price, brand, fuel type, transmission)
  - Real-time availability checking
  - Dynamic pricing (hourly/daily rates)
  - Booking conflict prevention
  - Add-ons selection (helmets, full fuel, etc.)

- **Payment Integration**
  - Razorpay, Stripe, PayPal support
  - UPI, Cards, Net Banking
  - Refund processing
  - Downloadable invoices

- **User Dashboard**
  - Booking management (past, current, upcoming)
  - KYC document upload
  - Favorite vehicles
  - Trip history and reviews

- **Location Services**
  - Google Maps integration
  - Pickup/drop location mapping
  - Optional geofencing

- **Notifications**
  - Email, SMS, In-app, Push notifications
  - Real-time booking updates

### 🛠️ Admin Features
- **Admin Dashboard**
  - Revenue analytics with charts
  - Booking statistics
  - User management metrics
  - Two-factor authentication

- **Fleet Management**
  - Vehicle CRUD operations
  - Image upload and management
  - Pricing control
  - Availability/maintenance mode

- **User Management**
  - User overview and actions
  - Ban/unban functionality
  - KYC approval system

- **Booking Management**
  - View and manage all bookings
  - Approve/cancel bookings
  - Trip history tracking

- **Financial Operations**
  - Revenue reports (PDF/Excel export)
  - Payment history
  - Promo code management

- **Support System**
  - Customer support tickets
  - Review moderation
  - Complaint resolution

## 🏗️ Project Structure

```
RENTup/
├── backend/                 # Node.js/Express.js API
│   ├── controllers/         # Route controllers
│   ├── models/             # Database models
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   ├── utils/              # Utility functions
│   ├── config/             # Configuration files
│   └── uploads/            # File uploads
├── frontend/               # React.js User Interface
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom hooks
│   │   ├── context/        # Context providers
│   │   ├── utils/          # Utility functions
│   │   └── assets/         # Static assets
├── admin-panel/            # React.js Admin Dashboard
│   ├── src/
│   │   ├── components/     # Admin components
│   │   ├── pages/          # Admin pages
│   │   ├── hooks/          # Admin hooks
│   │   └── utils/          # Admin utilities
├── mobile-app/             # React Native Mobile App
├── docs/                   # Documentation
└── README.md
```

## 🚀 Tech Stack

### Frontend
- **React.js** - User interface framework
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Query** - Data fetching and caching
- **React Hook Form** - Form handling
- **React Router** - Client-side routing

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **MongoDB/PostgreSQL** - Database
- **JWT** - Authentication
- **Multer** - File upload handling
- **Helmet.js** - Security middleware
- **Rate Limiting** - API protection

### Payment & Services
- **Razorpay/Stripe** - Payment processing
- **Google Maps API** - Location services
- **Firebase** - Authentication & notifications
- **AWS S3** - File storage (optional)
- **Nodemailer** - Email services
- **Twilio** - SMS services

### Mobile (Optional)
- **React Native** - Cross-platform mobile development
- **Flutter** - Alternative mobile framework

## 📋 Prerequisites

- Node.js (v18.0.0 or higher)
- npm (v8.0.0 or higher)
- MongoDB or PostgreSQL
- Google Maps API key
- Razorpay/Stripe account
- Firebase project (for auth & notifications)

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/rentup.git
   cd rentup
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Environment Setup**
   ```bash
   # Backend environment
   cp backend/.env.example backend/.env
   
   # Frontend environment
   cp frontend/.env.example frontend/.env
   
   # Admin panel environment
   cp admin-panel/.env.example admin-panel/.env
   ```

4. **Configure environment variables**
   - Database connection strings
   - Payment gateway keys
   - Google Maps API key
   - Email/SMS service credentials
   - JWT secrets

5. **Start the application**
   ```bash
   npm run dev
   ```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/verify-otp` - OTP verification
- `POST /api/auth/forgot-password` - Password reset
- `POST /api/auth/social-login` - Social authentication

### Vehicles
- `GET /api/vehicles` - Get available vehicles
- `GET /api/vehicles/:id` - Get vehicle details
- `POST /api/vehicles/search` - Search vehicles
- `GET /api/vehicles/:id/availability` - Check availability

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get user bookings
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Cancel booking

### Payments
- `POST /api/payments/create` - Create payment
- `POST /api/payments/verify` - Verify payment
- `POST /api/payments/refund` - Process refund

### Admin
- `GET /api/admin/dashboard` - Admin dashboard data
- `GET /api/admin/users` - User management
- `GET /api/admin/vehicles` - Vehicle management
- `GET /api/admin/bookings` - Booking management
- `GET /api/admin/reports` - Generate reports

## 🔐 Security Features

- **JWT Authentication** - Secure token-based auth
- **Role-based Access Control** - User/Admin/Staff roles
- **Rate Limiting** - API call protection
- **Data Validation** - Input sanitization
- **CORS Configuration** - Cross-origin resource sharing
- **Helmet.js** - Security headers
- **Password Hashing** - bcrypt encryption
- **OTP Verification** - Two-factor authentication

## 📊 Database Schema

### Users
- Authentication details
- Profile information
- KYC documents
- Booking history

### Vehicles
- Vehicle specifications
- Pricing information
- Availability status
- Maintenance records

### Bookings
- Booking details
- Payment information
- Trip status
- User reviews

### Payments
- Transaction records
- Payment methods
- Refund history

## 🎨 UI/UX Features

- **Responsive Design** - Works on all devices
- **Dark/Light Mode** - Theme switching
- **Progressive Web App** - PWA capabilities
- **Smooth Animations** - Framer Motion integration
- **Accessibility** - WCAG compliance
- **Search Optimization** - SEO-friendly

## 📱 Mobile App Features

- **Cross-platform** - iOS & Android
- **Push Notifications** - Real-time updates
- **Offline Support** - Basic functionality offline
- **Native Performance** - Optimized for mobile
- **Deep Linking** - Direct navigation
- **Biometric Auth** - Fingerprint/Face ID

## 🚀 Deployment

### Frontend (Netlify/Vercel)
```bash
npm run build
# Deploy build folder
```

### Backend (Heroku/Railway)
```bash
git push heroku main
# Or use Railway CLI
```

### Database
- MongoDB Atlas (cloud)
- PostgreSQL (Heroku/Railway)

### File Storage
- AWS S3
- Cloudinary
- Google Cloud Storage

## 🧪 Testing

```bash
# Run backend tests
cd backend && npm test

# Run frontend tests
cd frontend && npm test

# Run admin panel tests
cd admin-panel && npm test
```

## 📈 Performance Optimization

- **Code Splitting** - Lazy loading
- **Image Optimization** - WebP format
- **Caching Strategy** - Redis/Memory caching
- **Database Indexing** - Optimized queries
- **CDN Integration** - Fast asset delivery
- **Compression** - Gzip/Brotli compression

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- Documentation: [docs/](docs/)
- Issues: [GitHub Issues](https://github.com/yourusername/rentup/issues)
- Email: support@rentup.com

## 🎯 Roadmap

- [x] Core booking system
- [x] Payment integration
- [x] Admin panel
- [ ] Mobile app
- [ ] AI-powered recommendations
- [ ] IoT vehicle integration
- [ ] Multi-language support
- [ ] Advanced analytics

---

**Built with ❤️ by the RENTup Team**
