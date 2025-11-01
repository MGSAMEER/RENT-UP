import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCar, FaCalendarAlt, FaMapMarkerAlt, FaTimes, FaCheck, FaClock } from 'react-icons/fa';
import ModernCard from '../components/ui/ModernCard';
import ModernButton from '../components/ui/ModernButton';
import Loading from '../components/ui/Loading';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelId, setCancelId] = useState(null);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    // Fetch bookings from API (mocked for now)
    setTimeout(() => {
      setBookings([
        { id: 1, vehicle: 'Tesla Model S', location: 'San Francisco', start: '2024-07-15', end: '2024-07-18', status: 'upcoming', image: '/car.jpg' },
        { id: 2, vehicle: 'BMW i8', location: 'Los Angeles', start: '2024-06-10', end: '2024-06-12', status: 'completed', image: '/car2.jpg' },
      ]);
      setLoading(false);
    }, 800);
  }, []);

  const handleCancel = (id) => {
    setCancelId(id);
    setTimeout(() => {
      setBookings(bookings.filter(b => b.id !== id));
      setSuccess('Booking cancelled successfully!');
      setCancelId(null);
    }, 1000);
  };

  if (loading) return <Loading />;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bookings-page" style={{ minHeight: '100vh', padding: '2rem', background: 'var(--gradient-bg)' }}>
      <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24, color: 'var(--primary)' }}><FaCar style={{ marginRight: 8 }} /> My Bookings</h2>
      {success && <div style={{ color: 'green', fontSize: 16, marginBottom: 16 }}>{success}</div>}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'center' }}>
        {bookings.length === 0 ? (
          <div style={{ color: 'var(--text-secondary)', fontSize: 18 }}>No bookings yet.</div>
        ) : bookings.map(booking => (
          <ModernCard key={booking.id} style={{ width: 340, padding: 16, position: 'relative' }}>
            <img src={booking.image} alt={booking.vehicle} style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 12, marginBottom: 12 }} />
            <h3 style={{ fontSize: 22, fontWeight: 600, marginBottom: 6 }}>{booking.vehicle}</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <FaMapMarkerAlt /> <span>{booking.location}</span>
            </div>
            <div style={{ display: 'flex', gap: 12, marginBottom: 8 }}>
              <span><FaCalendarAlt style={{ marginRight: 4 }} /> {booking.start}</span>
              <span><FaClock style={{ marginRight: 4 }} /> {booking.end}</span>
            </div>
            <div style={{ marginBottom: 8 }}>
              {booking.status === 'upcoming' ? (
                <span style={{ color: '#facc15', fontWeight: 600 }}><FaClock style={{ marginRight: 4 }} /> Upcoming</span>
              ) : (
                <span style={{ color: '#4ade80', fontWeight: 600 }}><FaCheck style={{ marginRight: 4 }} /> Completed</span>
              )}
            </div>
            {booking.status === 'upcoming' && (
              <ModernButton variant="danger" size="sm" loading={cancelId === booking.id} onClick={() => handleCancel(booking.id)}>
                <FaTimes style={{ marginRight: 6 }} /> Cancel Booking
              </ModernButton>
            )}
          </ModernCard>
        ))}
      </div>
    </motion.div>
  );
};

export default Bookings; 