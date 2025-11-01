import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaCar, FaArrowRight } from 'react-icons/fa';
import ModernCard from '../components/ui/ModernCard';
import ModernButton from '../components/ui/ModernButton';
import ModernMap from '../components/ui/ModernMap';

const BookingConfirmation = () => {
  const navigate = useNavigate();
  const { bookingId } = useParams();
  
  // Mock booking details - in a real app, you'd fetch this based on bookingId
  const booking = {
    id: bookingId || 12345,
    vehicle: 'Tesla Model S',
    start: '2024-07-15',
    end: '2024-07-18',
    location: 'San Francisco',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=200&fit=crop',
  };

  // Handle case where booking data is not available
  if (!booking) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        background: 'var(--gradient-bg)' 
      }}>
        <ModernCard style={{ maxWidth: 420, width: '100%', padding: 32, textAlign: 'center' }}>
          <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>Booking Not Found</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>
            The booking you're looking for could not be found.
          </p>
          <ModernButton variant="primary" size="lg" onClick={() => navigate('/dashboard')}>
            <FaArrowRight style={{ marginRight: 8 }} /> Go to Dashboard
          </ModernButton>
        </ModernCard>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="booking-confirmation-page" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--gradient-bg)' }}>
      <ModernCard style={{ maxWidth: 420, width: '100%', padding: 32, textAlign: 'center' }}>
        <FaCheckCircle size={64} color="#4ade80" style={{ marginBottom: 16 }} />
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Booking Confirmed!</h2>
        <div style={{ color: 'var(--text-secondary)', marginBottom: 18 }}>Your booking for <b>{booking.vehicle}</b> is confirmed.</div>
        <img 
          src={booking.image} 
          alt={booking.vehicle} 
          style={{ width: 220, height: 120, objectFit: 'cover', borderRadius: 12, margin: '0 auto 16px' }}
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
        <div style={{ fontSize: 16, marginBottom: 8 }}><b>From:</b> {booking.start}</div>
        <div style={{ fontSize: 16, marginBottom: 18 }}><b>To:</b> {booking.end}</div>
        {/* Map Integration */}
        <div style={{ margin: '18px 0' }}>
          <ModernMap
            center={[37.7749, -122.4194]}
            zoom={13}
            markers={[{ position: [37.7749, -122.4194], popup: booking.vehicle }]}
            height="180px"
            style={{ margin: 0 }}
          />
        </div>
        <ModernButton variant="primary" size="lg" onClick={() => navigate('/dashboard')} style={{ marginBottom: 10 }}>
          <FaArrowRight style={{ marginRight: 8 }} /> Go to Dashboard
        </ModernButton>
        <ModernButton variant="secondary" size="lg" onClick={() => navigate('/bookings')}>
          <FaCar style={{ marginRight: 8 }} /> View My Bookings
        </ModernButton>
      </ModernCard>
    </motion.div>
  );
};

export default BookingConfirmation;
