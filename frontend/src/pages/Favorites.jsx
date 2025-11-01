import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHeart, FaCar, FaMapMarkerAlt, FaStar, FaTrash } from 'react-icons/fa';
import ModernCard from '../components/ui/ModernCard';
import ModernButton from '../components/ui/ModernButton';
import Loading from '../components/ui/Loading';

const Favorites = () => {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch favorites from API (mocked for now)
    setTimeout(() => {
      setFavorites([
        { id: 1, name: 'Tesla Model S', location: 'San Francisco', price: 120, rating: 4.8, image: '/car.jpg' },
        { id: 2, name: 'BMW i8', location: 'Los Angeles', price: 200, rating: 4.9, image: '/car2.jpg' },
      ]);
      setLoading(false);
    }, 800);
  }, []);

  const handleRemove = (id) => {
    setFavorites(favorites.filter(fav => fav.id !== id));
  };

  if (loading) return <Loading />;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="favorites-page" style={{ minHeight: '100vh', padding: '2rem', background: 'var(--gradient-bg)' }}>
      <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24, color: 'var(--primary)' }}><FaHeart style={{ marginRight: 8 }} /> Favorites</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'center' }}>
        {favorites.length === 0 ? (
          <div style={{ color: 'var(--text-secondary)', fontSize: 18 }}>No favorites yet.</div>
        ) : favorites.map(vehicle => (
          <ModernCard key={vehicle.id} style={{ width: 320, padding: 16, position: 'relative' }}>
            <img src={vehicle.image} alt={vehicle.name} style={{ width: '100%', height: 160, objectFit: 'cover', borderRadius: 12, marginBottom: 12 }} />
            <h3 style={{ fontSize: 22, fontWeight: 600, marginBottom: 6 }}>{vehicle.name}</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <FaMapMarkerAlt /> <span>{vehicle.location}</span>
              <FaStar color="#FFD700" /> <span>{vehicle.rating}</span>
            </div>
            <div style={{ fontWeight: 600, fontSize: 18, marginBottom: 8 }}>${vehicle.price} <span style={{ fontWeight: 400, fontSize: 14 }}>/ day</span></div>
            <div style={{ display: 'flex', gap: 8 }}>
              <ModernButton variant="primary" size="sm" onClick={() => navigate(`/vehicles/${vehicle.id}`)}>
                <FaCar style={{ marginRight: 6 }} /> View
              </ModernButton>
              <ModernButton variant="danger" size="sm" onClick={() => handleRemove(vehicle.id)}>
                <FaTrash style={{ marginRight: 6 }} /> Remove
              </ModernButton>
            </div>
          </ModernCard>
        ))}
      </div>
    </motion.div>
  );
};

export default Favorites;
