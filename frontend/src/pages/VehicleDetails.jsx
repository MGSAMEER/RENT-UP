import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaStar, FaMapMarkerAlt, FaArrowLeft } from 'react-icons/fa';
import ModernCard from '../components/ui/ModernCard';
import ModernButton from '../components/ui/ModernButton';
import ModernInput from '../components/ui/ModernInput';
import ModernModal from '../components/ui/Modal';
import Loading from '../components/ui/Loading';
import ModernMap from '../components/ui/ModernMap';

const VehicleDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBooking, setShowBooking] = useState(false);
  const [bookingData, setBookingData] = useState({
    startDate: '',
    endDate: '',
    passengers: 1
  });
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    // Fetch vehicle details from API (mocked for now)
    setTimeout(() => {
      setVehicle({
        id,
        name: 'Tesla Model S',
        location: 'San Francisco',
        price: 120,
        rating: 4.8,
        image: '/car.jpg',
        features: ['Electric', 'Automatic', 'GPS', 'Bluetooth'],
        description: 'A luxury electric sedan with autopilot and premium features.'
      });
      setLoading(false);
    }, 800);
  }, [id]);

  const handleBooking = (e) => {
    e.preventDefault();
    setBookingLoading(true);
    setBookingError('');
    setTimeout(() => {
      setBookingLoading(false);
      setBookingSuccess(true);
    }, 1200);
  };

  if (loading) return <Loading />;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="vehicle-details-page" style={{ minHeight: '100vh', padding: '2rem', background: 'var(--gradient-bg)' }}>
      <ModernButton variant="ghost" onClick={() => navigate(-1)} style={{ marginBottom: '1rem' }}>
        <FaArrowLeft /> Back
      </ModernButton>
      <ModernCard className="vehicle-details-card" style={{ maxWidth: 900, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'row', gap: '2rem', flexWrap: 'wrap' }}>
          <img src={vehicle.image} alt={vehicle.name} style={{ width: 320, height: 200, objectFit: 'cover', borderRadius: 16, boxShadow: '0 4px 32px rgba(0,0,0,0.12)' }} />
          <div style={{ flex: 1 }}>
            <h2 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>{vehicle.name}</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
              <FaMapMarkerAlt /> <span>{vehicle.location}</span>
              <FaStar color="#FFD700" /> <span>{vehicle.rating}</span>
            </div>
            <div style={{ fontSize: 18, color: 'var(--text-secondary)', marginBottom: 12 }}>{vehicle.description}</div>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 12 }}>
              {vehicle.features.map((f, i) => (
                <span key={i} style={{ background: 'rgba(255,255,255,0.12)', borderRadius: 8, padding: '4px 12px', fontSize: 14 }}>{f}</span>
              ))}
            </div>
            <div style={{ fontWeight: 600, fontSize: 22, marginBottom: 8 }}>
              ${vehicle.price} <span style={{ fontWeight: 400, fontSize: 16 }}>/ day</span>
            </div>
            <ModernButton variant="primary" size="lg" onClick={() => setShowBooking(true)}>
              Book Now
            </ModernButton>
          </div>
        </div>
        {/* Map Integration */}
        <div style={{ marginTop: 24 }}>
          <ModernMap
            center={[37.7749, -122.4194]}
            zoom={13}
            markers={[{ position: [37.7749, -122.4194], popup: vehicle.name }]}
            height="250px"
          />
        </div>
      </ModernCard>
      <ModernModal isOpen={showBooking} onClose={() => setShowBooking(false)}>
        <form onSubmit={handleBooking} style={{ display: 'flex', flexDirection: 'column', gap: 16, minWidth: 320 }}>
          <h3 style={{ fontSize: 22, fontWeight: 600, marginBottom: 8 }}>Book {vehicle.name}</h3>
          <ModernInput
            label="Start Date"
            type="date"
            value={bookingData.startDate}
            onChange={e => setBookingData({ ...bookingData, startDate: e.target.value })}
            required
          />
          <ModernInput
            label="End Date"
            type="date"
            value={bookingData.endDate}
            onChange={e => setBookingData({ ...bookingData, endDate: e.target.value })}
            required
          />
          <ModernInput
            label="Passengers"
            type="number"
            min={1}
            max={7}
            value={bookingData.passengers}
            onChange={e => setBookingData({ ...bookingData, passengers: e.target.value })}
            required
          />
          {bookingError && <div style={{ color: 'red', fontSize: 14 }}>{bookingError}</div>}
          {bookingSuccess && <div style={{ color: 'green', fontSize: 14 }}>Booking successful!</div>}
          <ModernButton type="submit" variant="primary" loading={bookingLoading}>
            {bookingLoading ? 'Booking...' : 'Confirm Booking'}
          </ModernButton>
        </form>
      </ModernModal>
    </motion.div>
  );
};

export default VehicleDetails;
