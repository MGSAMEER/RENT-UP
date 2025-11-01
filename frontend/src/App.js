import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { Toaster } from 'react-hot-toast';

// Modern Components
import ModernNavbar from './components/layout/ModernNavbar';
import ModernHome from './pages/ModernHome';
import ModernLogin from './pages/auth/ModernLogin';
import ProfileForm from './components/forms/ProfileForm';
import ChatWindow from './components/chat/ChatWindow';
import UserCard from './components/ui/UserCard';
import ThemeSwitcher from './components/ui/ThemeSwitcher';

// Full App Pages
import Dashboard from './pages/Dashboard';
import Vehicles from './pages/Vehicles';
import About from './pages/About';
import Contact from './pages/Contact';
import Map from './pages/Map';
import VehicleSearch from './pages/VehicleSearch';
import VehicleDetails from './pages/VehicleDetails';
import Wallet from './pages/Wallet';
import Favorites from './pages/Favorites';
import Bookings from './pages/Bookings';
import Notifications from './pages/Notifications';
import BookingConfirmation from './pages/BookingConfirmation';
import BookingPage from './pages/BookingPage';
import Register from './pages/Register';
import UserProfile from './pages/UserProfile';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Import global styles
import './index.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'var(--glass-bg)',
                color: 'var(--text-primary)',
                border: '1px solid var(--glass-border)',
                backdropFilter: 'blur(10px)',
              },
            }}
          />
          
          <ModernNavbar />
          
          <main className="main-content">
            <Routes>
              <Route path="/" element={<ModernHome />} />
              <Route path="/login" element={<ModernLogin />} />
              <Route path="/register" element={<Register />} />
              <Route path="/vehicles" element={<Vehicles />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/map" element={<Map />} />
              <Route path="/search" element={<VehicleSearch />} />
              <Route path="/vehicles/:id" element={<VehicleDetails />} />
              <Route path="/booking/:vehicleId" element={<ProtectedRoute><BookingPage /></ProtectedRoute>} />
              <Route path="/booking-confirmation/:bookingId" element={<ProtectedRoute><BookingConfirmation /></ProtectedRoute>} />
              <Route path="/booking-confirmation" element={<BookingConfirmation />} />
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
              <Route path="/wallet" element={<ProtectedRoute><Wallet /></ProtectedRoute>} />
              <Route path="/favorites" element={<ProtectedRoute><Favorites /></ProtectedRoute>} />
              <Route path="/bookings" element={<ProtectedRoute><Bookings /></ProtectedRoute>} />
              <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
              {/* Modern demo/test routes */}
              <Route path="/profile-form" element={<ProfileForm />} />
              <Route path="/chat" element={<ChatWindow />} />
              <Route path="/user-card" element={<UserCard />} />
              <Route path="/theme" element={<ThemeSwitcher />} />
              {/* Redirect all other routes to home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
