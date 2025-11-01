import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaMapMarkerAlt, FaCalendarAlt, FaClock, FaStar, FaUsers, FaCar, FaShieldAlt } from 'react-icons/fa';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { vehicleService } from '../services/vehicleService';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchData, setSearchData] = useState({
    location: '',
    pickupDate: '',
    returnDate: '',
    pickupTime: '10:00',
    returnTime: '10:00'
  });
  const [featuredVehicles, setFeaturedVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [popularLocations, setPopularLocations] = useState([
    'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Pune', 'Hyderabad'
  ]);

  useEffect(() => {
    fetchFeaturedVehicles();
  }, []);

  const fetchFeaturedVehicles = async () => {
    try {
      const response = await vehicleService.getFeaturedVehicles();
      setFeaturedVehicles(response.data || []);
    } catch (error) {
      console.error('Error fetching featured vehicles:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchData.location || !searchData.pickupDate || !searchData.returnDate) {
      alert('Please fill in all required fields');
      return;
    }
    
    const searchParams = new URLSearchParams({
      location: searchData.location,
      pickupDate: searchData.pickupDate,
      returnDate: searchData.returnDate,
      pickupTime: searchData.pickupTime,
      returnTime: searchData.returnTime
    });
    
    navigate(`/vehicles?${searchParams.toString()}`);
  };

  const handleInputChange = (e) => {
    setSearchData({
      ...searchData,
      [e.target.name]: e.target.value
    });
  };

  const handleLocationSelect = (location) => {
    setSearchData({
      ...searchData,
      location: location
    });
  };

  const handleVehicleClick = (vehicleId) => {
    navigate(`/vehicles/${vehicleId}`);
  };

  const features = [
    {
      icon: FaCar,
      title: 'Wide Selection',
      description: 'Choose from hundreds of cars across different categories'
    },
    {
icon: FaShieldAlt
      title: 'Safe & Secure',
      description: 'All vehicles are regularly sanitized and maintained'
    },
    {
      icon: FaUsers,
      title: '24/7 Support',
      description: 'Round-the-clock customer support for your peace of mind'
    },
    {
      icon: FaStar,
      title: 'Best Prices',
      description: 'Competitive pricing with transparent billing'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl font-bold mb-4">
              Rent Cars on the Go
            </h1>
            <p className="text-xl opacity-90 mb-8">
              Self-drive car rentals across India. Book hourly, daily, weekly or monthly.
            </p>
          </motion.div>

          {/* Search Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="max-w-4xl mx-auto p-6 bg-white text-gray-800 shadow-xl">
              <form onSubmit={handleSearch} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  {/* Location */}
                  <div className="relative">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <FaMapMarkerAlt className="inline mr-1" />
                      Location
                    </label>
                    <Input
                      name="location"
                      value={searchData.location}
                      onChange={handleInputChange}
                      placeholder="Enter city"
                      className="w-full"
                      required
                    />
                    {/* Popular Locations Dropdown */}
                    <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-md mt-1 z-10 max-h-40 overflow-y-auto hidden group-focus-within:block">
                      {popularLocations.map((location) => (
                        <div
                          key={location}
                          onClick={() => handleLocationSelect(location)}
                          className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                        >
                          {location}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pickup Date */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <FaCalendarAlt className="inline mr-1" />
                      Pickup Date
                    </label>
                    <Input
                      type="date"
                      name="pickupDate"
                      value={searchData.pickupDate}
                      onChange={handleInputChange}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full"
                      required
                    />
                  </div>

                  {/* Return Date */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <FaCalendarAlt className="inline mr-1" />
                      Return Date
                    </label>
                    <Input
                      type="date"
                      name="returnDate"
                      value={searchData.returnDate}
                      onChange={handleInputChange}
                      min={searchData.pickupDate || new Date().toISOString().split('T')[0]}
                      className="w-full"
                      required
                    />
                  </div>

                  {/* Pickup Time */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <FaClock className="inline mr-1" />
                      Pickup Time
                    </label>
                    <Input
                      type="time"
                      name="pickupTime"
                      value={searchData.pickupTime}
                      onChange={handleInputChange}
                      className="w-full"
                    />
                  </div>

                  {/* Return Time */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <FaClock className="inline mr-1" />
                      Return Time
                    </label>
                    <Input
                      type="time"
                      name="returnTime"
                      value={searchData.returnTime}
                      onChange={handleInputChange}
                      className="w-full"
                    />
                  </div>
                </div>

                <div className="flex justify-center">
                  <Button
                    type="submit"
                    className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg"
                  >
                    <FaSearch className="inline mr-2" />
                    Search Cars
                  </Button>
                </div>
              </form>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Why Choose RENTup?
            </h2>
            <p className="text-gray-600 text-lg">
              Experience the convenience of self-drive car rentals
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="text-2xl text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Vehicles */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Featured Vehicles
            </h2>
            <p className="text-gray-600 text-lg">
              Popular choices for your next trip
            </p>
          </motion.div>

          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <p className="text-gray-600 mt-2">Loading vehicles...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredVehicles.map((vehicle) => (
                <motion.div
                  key={vehicle._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  whileHover={{ scale: 1.05 }}
                  className="cursor-pointer"
                  onClick={() => handleVehicleClick(vehicle._id)}
                >
                  <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                    <div className="aspect-w-16 aspect-h-9">
                      <img
                        src={vehicle.images?.[0] || '/placeholder-car.jpg'}
                        alt={`${vehicle.make} ${vehicle.model}`}
                        className="w-full h-48 object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">
                        {vehicle.make} {vehicle.model}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {vehicle.category} • {vehicle.year}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <FaStar className="text-yellow-400 mr-1" />
                          <span className="text-gray-600">
                            {vehicle.rating || 4.5} ({vehicle.reviewCount || 0} reviews)
                          </span>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-blue-600">
                            ₹{vehicle.pricePerHour}
                          </p>
                          <p className="text-sm text-gray-500">per hour</p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}

          {!loading && featuredVehicles.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-600">No featured vehicles available at the moment.</p>
            </div>
          )}
        </div>
      </section>

      {/* Popular Locations */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Popular Destinations
            </h2>
            <p className="text-gray-600 text-lg">
              Explore cars available in these cities
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {popularLocations.map((location, index) => (
              <motion.div
                key={location}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="cursor-pointer"
                onClick={() => handleLocationSelect(location)}
              >
                <Card className="p-4 text-center hover:shadow-lg transition-shadow">
                  <FaMapMarkerAlt className="text-2xl text-blue-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-800">{location}</h3>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold mb-4">
              Ready to Hit the Road?
            </h2>
            <p className="text-xl opacity-90 mb-8">
              Book your perfect car in minutes and start your journey
            </p>
            <Button
              onClick={() => navigate('/vehicles')}
              className="px-8 py-3 bg-white text-blue-600 hover:bg-gray-100 font-medium rounded-lg"
            >
              Browse All Cars
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
