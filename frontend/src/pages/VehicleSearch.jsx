import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaSearch, FaFilter, FaStar, FaMapMarkerAlt, FaCalendarAlt, FaClock, FaHeart, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import ModernButton from '../components/ui/ModernButton';
import ModernInput from '../components/ui/ModernInput';
import ModernCard from '../components/ui/ModernCard';
import ModernMap from '../components/ui/ModernMap';
import { useAuth } from '../contexts/AuthContext';

const categories = ['SUV', 'Sedan', 'Hatchback', 'Luxury', 'Electric', 'Convertible'];

const VehicleSearch = () => {
  const [searchParams] = useSearchParams(); // setSearchParams currently unused
  const navigate = useNavigate();
  const { user } = useAuth();

  // Search state
  const [searchData, setSearchData] = useState({
    location: searchParams.get('location') || '',
    pickupDate: searchParams.get('pickupDate') || '',
    returnDate: searchParams.get('returnDate') || '',
    pickupTime: searchParams.get('pickupTime') || '10:00',
    returnTime: searchParams.get('returnTime') || '10:00'
  });

  // Filter state
  const [filters, setFilters] = useState({
    category: '',
    priceMin: '',
    priceMax: '',
    transmission: '',
    fuelType: '',
    seatingCapacity: '',
    rating: ''
  });

  // UI state
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy] = useState('relevance'); // setSortBy currently unused
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [, setTotalVehicles] = useState(0); // totalVehicles currently unused
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    fetchVehicles();
  }, [searchData, filters, sortBy, currentPage]);

  const fetchVehicles = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setVehicles([
        { id: 1, name: 'Tesla Model 3', location: 'Mumbai', price: 120, rating: 4.8, category: 'Electric', image: '', isFavorite: false },
        { id: 2, name: 'BMW X5', location: 'Delhi', price: 150, rating: 4.6, category: 'SUV', image: '', isFavorite: true },
        { id: 3, name: 'Audi A4', location: 'Bangalore', price: 100, rating: 4.5, category: 'Sedan', image: '', isFavorite: false }
      ]);
      setTotalVehicles(3);
      setTotalPages(1);
      setFavorites([2]);
      setLoading(false);
    }, 800);
  };

  const handleSearchChange = (e) => {
    setSearchData({ ...searchData, [e.target.name]: e.target.value });
  };

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      priceMin: '',
      priceMax: '',
      transmission: '',
      fuelType: '',
      seatingCapacity: '',
      rating: ''
    });
    setCurrentPage(1);
  };

  const handleFavoriteToggle = (vehicleId) => {
    if (!user) {
      navigate('/login');
      return;
    }
    setFavorites(favorites.includes(vehicleId) ? favorites.filter(id => id !== vehicleId) : [...favorites, vehicleId]);
  };

  const handleVehicleClick = (vehicleId) => {
    navigate(`/vehicles/${vehicleId}`);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="vehicle-search-page" style={{ minHeight: '100vh', padding: '2rem', background: 'var(--gradient-bg)' }}>
      <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24, color: 'var(--primary)' }}>Vehicle Search</h2>
      {/* Map Integration */}
      <div style={{ marginBottom: 32 }}>
        <ModernMap
          center={[37.7749, -122.4194]}
          zoom={12}
          markers={[
            { position: [37.7749, -122.4194], popup: 'Tesla Model S' },
            { position: [37.7849, -122.4094], popup: 'BMW i8' }
          ]}
          height="220px"
        />
      </div>
      <ModernCard style={{ marginBottom: '2rem', padding: '2rem' }}>
        <form style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
          <ModernInput
            label="Location"
            name="location"
            value={searchData.location}
            onChange={handleSearchChange}
            icon={<FaMapMarkerAlt />}
            style={{ flex: 1, minWidth: 180 }}
          />
          <ModernInput
            label="Pickup Date"
            name="pickupDate"
            type="date"
            value={searchData.pickupDate}
            onChange={handleSearchChange}
            icon={<FaCalendarAlt />}
            style={{ flex: 1, minWidth: 180 }}
          />
          <ModernInput
            label="Return Date"
            name="returnDate"
            type="date"
            value={searchData.returnDate}
            onChange={handleSearchChange}
            icon={<FaCalendarAlt />}
            style={{ flex: 1, minWidth: 180 }}
          />
          <ModernInput
            label="Pickup Time"
            name="pickupTime"
            type="time"
            value={searchData.pickupTime}
            onChange={handleSearchChange}
            icon={<FaClock />}
            style={{ flex: 1, minWidth: 120 }}
          />
          <ModernInput
            label="Return Time"
            name="returnTime"
            type="time"
            value={searchData.returnTime}
            onChange={handleSearchChange}
            icon={<FaClock />}
            style={{ flex: 1, minWidth: 120 }}
          />
          <ModernButton type="button" variant="primary" icon={<FaSearch />} style={{ minWidth: 120 }}>
            Search
          </ModernButton>
          <ModernButton type="button" variant="ghost" icon={<FaFilter />} onClick={() => setShowFilters(true)} style={{ minWidth: 120 }}>
            Filters
          </ModernButton>
        </form>
      </ModernCard>

      {/* Filter Modal */}
      {showFilters && (
        <ModernCard style={{ position: 'fixed', top: '10%', left: '50%', transform: 'translateX(-50%)', zIndex: 1000, maxWidth: 400, width: '100%', padding: '2rem' }}>
          <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 16 }}>Filter Vehicles</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ fontWeight: 500, marginBottom: 4, display: 'block' }}>Category</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {categories.map((category) => (
                  <ModernButton
                    key={category}
                    variant={filters.category === category ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => handleFilterChange('category', filters.category === category ? '' : category)}
                  >
                    {category}
                  </ModernButton>
                ))}
              </div>
            </div>
            <ModernInput label="Min Price" name="priceMin" value={filters.priceMin} onChange={e => handleFilterChange('priceMin', e.target.value)} type="number" />
            <ModernInput label="Max Price" name="priceMax" value={filters.priceMax} onChange={e => handleFilterChange('priceMax', e.target.value)} type="number" />
            <ModernInput label="Transmission" name="transmission" value={filters.transmission} onChange={e => handleFilterChange('transmission', e.target.value)} />
            <ModernInput label="Fuel Type" name="fuelType" value={filters.fuelType} onChange={e => handleFilterChange('fuelType', e.target.value)} />
            <ModernInput label="Seating Capacity" name="seatingCapacity" value={filters.seatingCapacity} onChange={e => handleFilterChange('seatingCapacity', e.target.value)} type="number" />
            <ModernInput label="Rating" name="rating" value={filters.rating} onChange={e => handleFilterChange('rating', e.target.value)} type="number" />
            <div style={{ display: 'flex', gap: '1rem', marginTop: 12 }}>
              <ModernButton variant="primary" onClick={() => setShowFilters(false)} style={{ flex: 1 }}>Apply</ModernButton>
              <ModernButton variant="ghost" onClick={clearFilters} style={{ flex: 1 }}>Clear</ModernButton>
            </div>
          </div>
        </ModernCard>
      )}

      {/* Vehicle List */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        {loading ? (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '4rem 0' }}>
            <div className="loader" />
          </div>
        ) : vehicles.length === 0 ? (
          <ModernCard style={{ gridColumn: '1/-1', textAlign: 'center', padding: '3rem 1rem' }}>
            <h3 style={{ fontSize: 22, fontWeight: 600, marginBottom: 8 }}>No vehicles found</h3>
            <p style={{ color: '#888' }}>Try adjusting your search or filters.</p>
          </ModernCard>
        ) : vehicles.map(vehicle => (
          <ModernCard key={vehicle.id} style={{ position: 'relative', padding: '1.5rem' }}>
            <div style={{ position: 'absolute', top: 16, right: 16 }}>
              <ModernButton
                variant={favorites.includes(vehicle.id) ? 'primary' : 'ghost'}
                size="sm"
                icon={<FaHeart />}
                onClick={() => handleFavoriteToggle(vehicle.id)}
                style={{ borderRadius: '50%' }}
              />
            </div>
            <div style={{ height: 160, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: 16, marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 32, fontWeight: 700 }}>
              {vehicle.name.charAt(0)}
            </div>
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>{vehicle.name}</h3>
            <div style={{ color: '#888', marginBottom: 8 }}>{vehicle.location} &middot; {vehicle.category}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <FaStar style={{ color: '#FFD700' }} />
              <span style={{ fontWeight: 600 }}>{vehicle.rating}</span>
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--primary-color)', marginBottom: 12 }}>&#8377;{vehicle.price} / day</div>
            <ModernButton variant="primary" onClick={() => handleVehicleClick(vehicle.id)} style={{ width: '100%' }}>
              View Details
            </ModernButton>
          </ModernCard>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: 32 }}>
          <ModernButton variant="ghost" disabled={currentPage === 1} onClick={() => handlePageChange(currentPage - 1)} icon={<FaChevronLeft />}>Prev</ModernButton>
          {[...Array(totalPages)].map((_, idx) => (
            <ModernButton key={idx} variant={currentPage === idx + 1 ? 'primary' : 'ghost'} onClick={() => handlePageChange(idx + 1)}>{idx + 1}</ModernButton>
          ))}
          <ModernButton variant="ghost" disabled={currentPage === totalPages} onClick={() => handlePageChange(currentPage + 1)} icon={<FaChevronRight />}>Next</ModernButton>
        </div>
      )}
    </motion.div>
  );
};

export default VehicleSearch;
