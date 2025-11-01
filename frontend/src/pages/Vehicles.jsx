import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaMapMarkerAlt, FaCalendarAlt, FaClock, FaFilter, FaStar, FaHeart, FaGasPump, FaUsers, FaCogs, FaChevronDown } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const Vehicles = () => {
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState({
    location: '',
    pickupDate: '',
    returnDate: '',
    pickupTime: '10:00',
    returnTime: '10:00'
  });
  
  const [filters, setFilters] = useState({
    category: '',
    priceRange: '',
    transmission: '',
    fuelType: '',
    seatingCapacity: ''
  });
  
  const [showFilters, setShowFilters] = useState(false);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState([]);
  const [sortBy, setSortBy] = useState('recommended');

  // Mock vehicle data
  const mockVehicles = [
    {
      id: 1,
      name: 'Tesla Model 3',
      category: 'Electric',
      location: 'Downtown Mumbai',
      price: 2500,
      rating: 4.8,
      reviews: 124,
      transmission: 'Automatic',
      fuel: 'Electric',
      seats: 5,
      image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=250&fit=crop',
      features: ['GPS', 'Bluetooth', 'AC', 'Autopilot']
    },
    {
      id: 2,
      name: 'BMW X5',
      category: 'SUV',
      location: 'South Delhi',
      price: 3200,
      rating: 4.6,
      reviews: 89,
      transmission: 'Automatic',
      fuel: 'Petrol',
      seats: 7,
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=250&fit=crop',
      features: ['GPS', 'Leather Seats', 'Sunroof', 'Premium Audio']
    },
    {
      id: 3,
      name: 'Honda City',
      category: 'Sedan',
      location: 'Koramangala Bangalore',
      price: 1800,
      rating: 4.4,
      reviews: 156,
      transmission: 'Manual',
      fuel: 'Petrol',
      seats: 5,
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=250&fit=crop',
      features: ['GPS', 'Bluetooth', 'AC', 'USB Charging']
    },
    {
      id: 4,
      name: 'Maruti Swift',
      category: 'Hatchback',
      location: 'Andheri Mumbai',
      price: 1200,
      rating: 4.2,
      reviews: 201,
      transmission: 'Manual',
      fuel: 'Petrol',
      seats: 5,
      image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=250&fit=crop',
      features: ['GPS', 'Bluetooth', 'AC']
    },
    {
      id: 5,
      name: 'Audi A4',
      category: 'Luxury',
      location: 'Gurgaon',
      price: 4500,
      rating: 4.9,
      reviews: 67,
      transmission: 'Automatic',
      fuel: 'Petrol',
      seats: 5,
      image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=250&fit=crop',
      features: ['GPS', 'Leather Seats', 'Sunroof', 'Premium Audio', 'Heated Seats']
    },
    {
      id: 6,
      name: 'Mahindra Thar',
      category: 'SUV',
      location: 'Pune',
      price: 2800,
      rating: 4.5,
      reviews: 93,
      transmission: 'Manual',
      fuel: 'Diesel',
      seats: 4,
      image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=250&fit=crop',
      features: ['GPS', '4WD', 'Off-road Ready', 'Bluetooth']
    }
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setVehicles(mockVehicles);
      setLoading(false);
    }, 1000);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    // Handle search logic here
    console.log('Searching with:', searchData);
  };

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  const toggleFavorite = (vehicleId) => {
    setFavorites(prev => 
      prev.includes(vehicleId) 
        ? prev.filter(id => id !== vehicleId)
        : [...prev, vehicleId]
    );
  };

  const categories = ['All', 'SUV', 'Sedan', 'Hatchback', 'Luxury', 'Electric'];
  const priceRanges = ['Under ₹2000', '₹2000-₹3000', '₹3000-₹4000', 'Above ₹4000'];
  const transmissionTypes = ['All', 'Manual', 'Automatic'];
  const fuelTypes = ['All', 'Petrol', 'Diesel', 'Electric'];
  const seatOptions = ['All', '4', '5', '7', '8+'];

  const filteredVehicles = vehicles.filter(vehicle => {
    if (filters.category && filters.category !== 'All' && vehicle.category !== filters.category) return false;
    if (filters.transmission && filters.transmission !== 'All' && vehicle.transmission !== filters.transmission) return false;
    if (filters.fuelType && filters.fuelType !== 'All' && vehicle.fuel !== filters.fuelType) return false;
    if (filters.seatingCapacity && filters.seatingCapacity !== 'All' && vehicle.seats.toString() !== filters.seatingCapacity) return false;
    return true;
  });

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '2rem 0'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <h1 style={{ 
            fontSize: '3rem', 
            fontWeight: '700', 
            color: 'white', 
            marginBottom: '1rem',
            textShadow: '0 2px 4px rgba(0,0,0,0.3)'
          }}>
            Find Your Perfect Ride
          </h1>
          <p style={{ 
            fontSize: '1.2rem', 
            color: 'rgba(255,255,255,0.9)', 
            maxWidth: '600px', 
            margin: '0 auto' 
          }}>
            Choose from our premium collection of vehicles for every occasion
          </p>
        </motion.div>

        {/* Enhanced Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            padding: '2rem',
            marginBottom: '2rem',
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
          }}
        >
          <form onSubmit={handleSearch}>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: '1rem',
              marginBottom: '1.5rem'
            }}>
              
              {/* Location Input */}
              <div style={{ position: 'relative' }}>
                <FaMapMarkerAlt style={{ 
                  position: 'absolute', 
                  left: '12px', 
                  top: '50%', 
                  transform: 'translateY(-50%)', 
                  color: '#666',
                  zIndex: 2
                }} />
                <input
                  type="text"
                  placeholder="Where do you want to pick up?"
                  value={searchData.location}
                  onChange={(e) => setSearchData({...searchData, location: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '12px 12px 12px 40px',
                    border: '2px solid #e0e0e0',
                    borderRadius: '12px',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    backgroundColor: 'white'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                />
              </div>

              {/* Pickup Date */}
              <div style={{ position: 'relative' }}>
                <FaCalendarAlt style={{ 
                  position: 'absolute', 
                  left: '12px', 
                  top: '50%', 
                  transform: 'translateY(-50%)', 
                  color: '#666',
                  zIndex: 2
                }} />
                <input
                  type="date"
                  value={searchData.pickupDate}
                  onChange={(e) => setSearchData({...searchData, pickupDate: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '12px 12px 12px 40px',
                    border: '2px solid #e0e0e0',
                    borderRadius: '12px',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    backgroundColor: 'white'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                />
              </div>

              {/* Return Date */}
              <div style={{ position: 'relative' }}>
                <FaCalendarAlt style={{ 
                  position: 'absolute', 
                  left: '12px', 
                  top: '50%', 
                  transform: 'translateY(-50%)', 
                  color: '#666',
                  zIndex: 2
                }} />
                <input
                  type="date"
                  value={searchData.returnDate}
                  onChange={(e) => setSearchData({...searchData, returnDate: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '12px 12px 12px 40px',
                    border: '2px solid #e0e0e0',
                    borderRadius: '12px',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    backgroundColor: 'white'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                />
              </div>

              {/* Pickup Time */}
              <div style={{ position: 'relative' }}>
                <FaClock style={{ 
                  position: 'absolute', 
                  left: '12px', 
                  top: '50%', 
                  transform: 'translateY(-50%)', 
                  color: '#666',
                  zIndex: 2
                }} />
                <input
                  type="time"
                  value={searchData.pickupTime}
                  onChange={(e) => setSearchData({...searchData, pickupTime: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '12px 12px 12px 40px',
                    border: '2px solid #e0e0e0',
                    borderRadius: '12px',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    backgroundColor: 'white'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                />
              </div>
            </div>
            
            {/* Search and Filter Buttons */}
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button
                type="submit"
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  padding: '12px 30px',
                  borderRadius: '25px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
                }}
                onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
              >
                <FaSearch /> Search Vehicles
              </button>
              
              <button
                type="button"
                onClick={() => setShowFilters(!showFilters)}
                style={{
                  background: 'white',
                  color: '#667eea',
                  border: '2px solid #667eea',
                  padding: '12px 30px',
                  borderRadius: '25px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.target.style.background = '#667eea';
                  e.target.style.color = 'white';
                }}
                onMouseOut={(e) => {
                  e.target.style.background = 'white';
                  e.target.style.color = '#667eea';
                }}
              >
                <FaFilter /> Filters
              </button>
            </div>
          </form>
        </motion.div>

        {/* Filters Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.3 }}
            style={{
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
              borderRadius: '15px',
              padding: '1.5rem',
              marginBottom: '2rem',
              boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              
              {/* Category Filter */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333' }}>Category</label>
                <select
                  value={filters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '2px solid #e0e0e0',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    backgroundColor: 'white'
                  }}
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              {/* Transmission Filter */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333' }}>Transmission</label>
                <select
                  value={filters.transmission}
                  onChange={(e) => handleFilterChange('transmission', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '2px solid #e0e0e0',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    backgroundColor: 'white'
                  }}
                >
                  {transmissionTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              {/* Fuel Type Filter */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333' }}>Fuel Type</label>
                <select
                  value={filters.fuelType}
                  onChange={(e) => handleFilterChange('fuelType', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '2px solid #e0e0e0',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    backgroundColor: 'white'
                  }}
                >
                  {fuelTypes.map(fuel => (
                    <option key={fuel} value={fuel}>{fuel}</option>
                  ))}
                </select>
              </div>

              {/* Seating Capacity Filter */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333' }}>Seats</label>
                <select
                  value={filters.seatingCapacity}
                  onChange={(e) => handleFilterChange('seatingCapacity', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '2px solid #e0e0e0',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    backgroundColor: 'white'
                  }}
                >
                  {seatOptions.map(seat => (
                    <option key={seat} value={seat}>{seat}</option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>
        )}

        {/* Sort Options */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2 style={{ color: 'white', fontSize: '1.5rem', fontWeight: '600' }}>
            {filteredVehicles.length} vehicles available
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <label style={{ color: 'white', fontWeight: '500' }}>Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                padding: '8px 12px',
                border: 'none',
                borderRadius: '8px',
                fontSize: '1rem',
                backgroundColor: 'white',
                cursor: 'pointer'
              }}
            >
              <option value="recommended">Recommended</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Vehicle Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
            gap: '2rem'
          }}
        >
          {loading ? (
            // Loading skeleton
            Array.from({ length: 6 }).map((_, index) => (
              <div key={index} style={{
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '15px',
                height: '400px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '1.2rem'
              }}>
                Loading...
              </div>
            ))
          ) : (
            filteredVehicles.map((vehicle, index) => (
              <motion.div
                key={vehicle.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                style={{
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '15px',
                  overflow: 'hidden',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.3)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';
                }}
                onClick={() => navigate(`/vehicles/${vehicle.id}`)}
              >
                {/* Vehicle Image */}
                <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.3s ease'
                    }}
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(vehicle.id);
                    }}
                    style={{
                      position: 'absolute',
                      top: '10px',
                      right: '10px',
                      background: 'rgba(255, 255, 255, 0.9)',
                      border: 'none',
                      borderRadius: '50%',
                      width: '40px',
                      height: '40px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <FaHeart style={{ 
                      color: favorites.includes(vehicle.id) ? '#ff4757' : '#ccc',
                      fontSize: '1.2rem'
                    }} />
                  </button>
                  <div style={{
                    position: 'absolute',
                    bottom: '10px',
                    left: '10px',
                    background: 'rgba(0, 0, 0, 0.7)',
                    color: 'white',
                    padding: '5px 10px',
                    borderRadius: '15px',
                    fontSize: '0.8rem',
                    fontWeight: '500'
                  }}>
                    {vehicle.category}
                  </div>
                </div>

                {/* Vehicle Details */}
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{ 
                    fontSize: '1.3rem', 
                    fontWeight: '700', 
                    marginBottom: '8px',
                    color: '#333'
                  }}>
                    {vehicle.name}
                  </h3>
                  
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '5px',
                    marginBottom: '10px',
                    color: '#666'
                  }}>
                    <FaMapMarkerAlt style={{ fontSize: '0.9rem' }} />
                    <span style={{ fontSize: '0.9rem' }}>{vehicle.location}</span>
                  </div>

                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '5px',
                    marginBottom: '15px'
                  }}>
                    <FaStar style={{ color: '#ffc107', fontSize: '1rem' }} />
                    <span style={{ fontWeight: '600', color: '#333' }}>{vehicle.rating}</span>
                    <span style={{ color: '#666', fontSize: '0.9rem' }}>({vehicle.reviews} reviews)</span>
                  </div>

                  {/* Vehicle Specs */}
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    marginBottom: '15px',
                    padding: '10px',
                    background: '#f8f9fa',
                    borderRadius: '8px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <FaUsers style={{ color: '#667eea' }} />
                      <span style={{ fontSize: '0.9rem', color: '#666' }}>{vehicle.seats} seats</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <FaGasPump style={{ color: '#667eea' }} />
                      <span style={{ fontSize: '0.9rem', color: '#666' }}>{vehicle.fuel}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <FaCogs style={{ color: '#667eea' }} />
                      <span style={{ fontSize: '0.9rem', color: '#666' }}>{vehicle.transmission}</span>
                    </div>
                  </div>

                  {/* Price */}
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    marginTop: '15px'
                  }}>
                    <div>
                      <span style={{ 
                        fontSize: '1.5rem', 
                        fontWeight: '700', 
                        color: '#667eea'
                      }}>
                        ₹{vehicle.price}
                      </span>
                      <span style={{ 
                        fontSize: '0.9rem', 
                        color: '#666',
                        marginLeft: '5px'
                      }}>
                        /day
                      </span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/booking/${vehicle.id}`);
                      }}
                      style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        border: 'none',
                        padding: '8px 16px',
                        borderRadius: '20px',
                        fontSize: '0.9rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </motion.div>

        {/* Show more button */}
        {!loading && filteredVehicles.length > 0 && (
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <button
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(10px)',
                color: 'white',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                padding: '12px 30px',
                borderRadius: '25px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.3)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              Load More Vehicles
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Vehicles;
