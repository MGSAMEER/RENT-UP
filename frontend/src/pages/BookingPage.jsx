import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaCar, 
  FaCalendarAlt, 
  FaMapMarkerAlt, 
  FaClock, 
  FaUsers, 
  FaGasPump, 
  FaCogs, 
  FaShieldAlt,
  FaCheckCircle,
  FaCreditCard,
  FaArrowLeft,
  FaStar,
  FaPhone,
  FaEnvelope
} from 'react-icons/fa';
import ModernCard from '../components/ui/ModernCard';
import ModernButton from '../components/ui/ModernButton';
import ModernInput from '../components/ui/ModernInput';

const BookingPage = () => {
  const { vehicleId } = useParams();
  const navigate = useNavigate();
  
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    pickupDate: '',
    returnDate: '',
    pickupTime: '10:00',
    returnTime: '10:00',
    pickupLocation: '',
    returnLocation: '',
    driverAge: '',
    contactName: '',
    contactPhone: '',
    contactEmail: '',
    specialRequests: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mock vehicle data - in real app, this would come from API
  const mockVehicle = {
    id: vehicleId,
    name: 'Tesla Model 3',
    category: 'Electric',
    location: 'Downtown Mumbai',
    price: 2500,
    rating: 4.8,
    reviews: 124,
    transmission: 'Automatic',
    fuel: 'Electric',
    seats: 5,
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&h=400&fit=crop',
    features: ['GPS Navigation', 'Bluetooth', 'AC', 'Autopilot', 'Premium Audio'],
    description: 'Experience luxury and sustainability with our Tesla Model 3. Perfect for city driving with advanced autopilot features.',
    insurance: 'Comprehensive Coverage',
    mileage: 'Unlimited',
    cancellation: 'Free cancellation up to 24 hours before pickup'
  };

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setVehicle(mockVehicle);
      setLoading(false);
    }, 1000);
  }, [vehicleId]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};
    
    if (step === 1) {
      if (!bookingData.pickupDate) newErrors.pickupDate = 'Pickup date is required';
      if (!bookingData.returnDate) newErrors.returnDate = 'Return date is required';
      if (!bookingData.pickupLocation) newErrors.pickupLocation = 'Pickup location is required';
      if (!bookingData.returnLocation) newErrors.returnLocation = 'Return location is required';
      if (!bookingData.driverAge) newErrors.driverAge = 'Driver age is required';
      else if (bookingData.driverAge < 18) newErrors.driverAge = 'Driver must be at least 18 years old';
    }
    
    if (step === 2) {
      if (!bookingData.contactName) newErrors.contactName = 'Name is required';
      if (!bookingData.contactPhone) newErrors.contactPhone = 'Phone number is required';
      if (!bookingData.contactEmail) newErrors.contactEmail = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(bookingData.contactEmail)) newErrors.contactEmail = 'Please enter a valid email';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async () => {
    if (!validateStep(2)) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      alert('Booking confirmed! You will receive a confirmation email shortly.');
      navigate('/bookings');
    }, 2000);
  };

  const calculateTotalPrice = () => {
    if (!bookingData.pickupDate || !bookingData.returnDate) return 0;
    
    const pickup = new Date(bookingData.pickupDate);
    const returnDate = new Date(bookingData.returnDate);
    const days = Math.ceil((returnDate - pickup) / (1000 * 60 * 60 * 24));
    
    return days * (vehicle?.price || 0);
  };

  const getDays = () => {
    if (!bookingData.pickupDate || !bookingData.returnDate) return 0;
    
    const pickup = new Date(bookingData.pickupDate);
    const returnDate = new Date(bookingData.returnDate);
    return Math.ceil((returnDate - pickup) / (1000 * 60 * 60 * 24));
  };

  if (loading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <div style={{ color: 'white', fontSize: '1.2rem' }}>Loading vehicle details...</div>
      </div>
    );
  }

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
          style={{ marginBottom: '2rem' }}
        >
          <ModernButton
            variant="ghost"
            onClick={() => navigate('/vehicles')}
            style={{ 
              color: 'white', 
              marginBottom: '1rem',
              border: '2px solid rgba(255,255,255,0.3)'
            }}
          >
            <FaArrowLeft style={{ marginRight: '0.5rem' }} />
            Back to Vehicles
          </ModernButton>
          
          <h1 style={{ 
            fontSize: '2.5rem', 
            fontWeight: '700', 
            color: 'white', 
            marginBottom: '0.5rem',
            textShadow: '0 2px 4px rgba(0,0,0,0.3)'
          }}>
            Book Your Vehicle
          </h1>
          
          <p style={{ 
            fontSize: '1.1rem', 
            color: 'rgba(255,255,255,0.9)',
            marginBottom: '2rem'
          }}>
            Complete your booking in just a few simple steps
          </p>
          
          {/* Progress Steps */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            gap: '2rem', 
            marginBottom: '2rem' 
          }}>
            {[1, 2, 3].map((step) => (
              <div key={step} style={{ 
                display: 'flex', 
                alignItems: 'center', 
                color: currentStep >= step ? '#4ade80' : 'rgba(255,255,255,0.5)'
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: currentStep >= step ? '#4ade80' : 'rgba(255,255,255,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '0.5rem',
                  fontWeight: '600'
                }}>
                  {currentStep > step ? <FaCheckCircle /> : step}
                </div>
                <span style={{ fontWeight: '500' }}>
                  {step === 1 ? 'Trip Details' : step === 2 ? 'Contact Info' : 'Confirmation'}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '2rem' }}>
          
          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <ModernCard style={{ 
              padding: '2rem',
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
              borderRadius: '20px'
            }}>
              
              {/* Step 1: Trip Details */}
              {currentStep === 1 && (
                <div>
                  <h3 style={{ 
                    fontSize: '1.5rem', 
                    fontWeight: '700', 
                    marginBottom: '1.5rem',
                    color: '#333'
                  }}>
                    Trip Details
                  </h3>
                  
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
                    gap: '1rem',
                    marginBottom: '2rem'
                  }}>
                    <ModernInput
                      label="Pickup Date"
                      name="pickupDate"
                      type="date"
                      value={bookingData.pickupDate}
                      onChange={handleInputChange}
                      error={errors.pickupDate}
                      icon={<FaCalendarAlt />}
                      required
                    />
                    
                    <ModernInput
                      label="Return Date"
                      name="returnDate"
                      type="date"
                      value={bookingData.returnDate}
                      onChange={handleInputChange}
                      error={errors.returnDate}
                      icon={<FaCalendarAlt />}
                      required
                    />
                    
                    <ModernInput
                      label="Pickup Time"
                      name="pickupTime"
                      type="time"
                      value={bookingData.pickupTime}
                      onChange={handleInputChange}
                      icon={<FaClock />}
                    />
                    
                    <ModernInput
                      label="Return Time"
                      name="returnTime"
                      type="time"
                      value={bookingData.returnTime}
                      onChange={handleInputChange}
                      icon={<FaClock />}
                    />
                  </div>
                  
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
                    gap: '1rem',
                    marginBottom: '2rem'
                  }}>
                    <ModernInput
                      label="Pickup Location"
                      name="pickupLocation"
                      value={bookingData.pickupLocation}
                      onChange={handleInputChange}
                      error={errors.pickupLocation}
                      placeholder="Enter pickup address"
                      icon={<FaMapMarkerAlt />}
                      required
                    />
                    
                    <ModernInput
                      label="Return Location"
                      name="returnLocation"
                      value={bookingData.returnLocation}
                      onChange={handleInputChange}
                      error={errors.returnLocation}
                      placeholder="Enter return address"
                      icon={<FaMapMarkerAlt />}
                      required
                    />
                    
                    <ModernInput
                      label="Driver Age"
                      name="driverAge"
                      type="number"
                      value={bookingData.driverAge}
                      onChange={handleInputChange}
                      error={errors.driverAge}
                      placeholder="Enter your age"
                      min="18"
                      required
                    />
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <ModernButton
                      variant="primary"
                      onClick={handleNext}
                      style={{ minWidth: '150px' }}
                    >
                      Next Step
                    </ModernButton>
                  </div>
                </div>
              )}
              
              {/* Step 2: Contact Information */}
              {currentStep === 2 && (
                <div>
                  <h3 style={{ 
                    fontSize: '1.5rem', 
                    fontWeight: '700', 
                    marginBottom: '1.5rem',
                    color: '#333'
                  }}>
                    Contact Information
                  </h3>
                  
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
                    gap: '1rem',
                    marginBottom: '2rem'
                  }}>
                    <ModernInput
                      label="Full Name"
                      name="contactName"
                      value={bookingData.contactName}
                      onChange={handleInputChange}
                      error={errors.contactName}
                      placeholder="Enter your full name"
                      icon={<FaUsers />}
                      required
                    />
                    
                    <ModernInput
                      label="Phone Number"
                      name="contactPhone"
                      type="tel"
                      value={bookingData.contactPhone}
                      onChange={handleInputChange}
                      error={errors.contactPhone}
                      placeholder="Enter your phone number"
                      icon={<FaPhone />}
                      required
                    />
                    
                    <ModernInput
                      label="Email Address"
                      name="contactEmail"
                      type="email"
                      value={bookingData.contactEmail}
                      onChange={handleInputChange}
                      error={errors.contactEmail}
                      placeholder="Enter your email"
                      icon={<FaEnvelope />}
                      required
                    />
                  </div>
                  
                  <div style={{ marginBottom: '2rem' }}>
                    <label style={{ 
                      display: 'block', 
                      marginBottom: '0.5rem', 
                      fontWeight: '600', 
                      color: '#333' 
                    }}>
                      Special Requests (Optional)
                    </label>
                    <textarea
                      name="specialRequests"
                      value={bookingData.specialRequests}
                      onChange={handleInputChange}
                      placeholder="Any special requests or requirements..."
                      style={{
                        width: '100%',
                        padding: '1rem',
                        border: '2px solid #e0e0e0',
                        borderRadius: '8px',
                        fontSize: '1rem',
                        resize: 'vertical',
                        minHeight: '100px'
                      }}
                    />
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <ModernButton
                      variant="secondary"
                      onClick={handlePrevious}
                      style={{ minWidth: '150px' }}
                    >
                      Previous
                    </ModernButton>
                    
                    <ModernButton
                      variant="primary"
                      onClick={handleNext}
                      style={{ minWidth: '150px' }}
                    >
                      Review Booking
                    </ModernButton>
                  </div>
                </div>
              )}
              
              {/* Step 3: Confirmation */}
              {currentStep === 3 && (
                <div>
                  <h3 style={{ 
                    fontSize: '1.5rem', 
                    fontWeight: '700', 
                    marginBottom: '1.5rem',
                    color: '#333'
                  }}>
                    Confirm Your Booking
                  </h3>
                  
                  <div style={{ 
                    background: '#f8f9fa', 
                    padding: '1.5rem', 
                    borderRadius: '12px',
                    marginBottom: '2rem'
                  }}>
                    <h4 style={{ marginBottom: '1rem', color: '#333' }}>Trip Summary</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div>
                        <strong>Pickup:</strong> {bookingData.pickupDate} at {bookingData.pickupTime}
                      </div>
                      <div>
                        <strong>Return:</strong> {bookingData.returnDate} at {bookingData.returnTime}
                      </div>
                      <div>
                        <strong>Duration:</strong> {getDays()} days
                      </div>
                      <div>
                        <strong>Contact:</strong> {bookingData.contactName}
                      </div>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <ModernButton
                      variant="secondary"
                      onClick={handlePrevious}
                      style={{ minWidth: '150px' }}
                    >
                      Previous
                    </ModernButton>
                    
                    <ModernButton
                      variant="primary"
                      onClick={handleSubmit}
                      loading={isSubmitting}
                      style={{ minWidth: '150px' }}
                    >
                      <FaCreditCard style={{ marginRight: '0.5rem' }} />
                      {isSubmitting ? 'Processing...' : 'Confirm Booking'}
                    </ModernButton>
                  </div>
                </div>
              )}
            </ModernCard>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <ModernCard style={{ 
              padding: '1.5rem',
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
              borderRadius: '20px',
              position: 'sticky',
              top: '2rem'
            }}>
              {/* Vehicle Details */}
              <img
                src={vehicle.image}
                alt={vehicle.name}
                style={{
                  width: '100%',
                  height: '200px',
                  objectFit: 'cover',
                  borderRadius: '12px',
                  marginBottom: '1rem'
                }}
              />
              
              <h3 style={{ 
                fontSize: '1.3rem', 
                fontWeight: '700', 
                marginBottom: '0.5rem',
                color: '#333'
              }}>
                {vehicle.name}
              </h3>
              
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem',
                marginBottom: '1rem'
              }}>
                <FaStar style={{ color: '#ffc107' }} />
                <span style={{ fontWeight: '600' }}>{vehicle.rating}</span>
                <span style={{ color: '#666' }}>({vehicle.reviews} reviews)</span>
              </div>
              
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: '1fr 1fr', 
                gap: '0.5rem',
                marginBottom: '1.5rem',
                fontSize: '0.9rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FaUsers style={{ color: '#667eea' }} />
                  <span>{vehicle.seats} seats</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FaGasPump style={{ color: '#667eea' }} />
                  <span>{vehicle.fuel}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FaCogs style={{ color: '#667eea' }} />
                  <span>{vehicle.transmission}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FaShieldAlt style={{ color: '#667eea' }} />
                  <span>Insured</span>
                </div>
              </div>
              
              {/* Pricing */}
              <div style={{ 
                borderTop: '1px solid #e0e0e0', 
                paddingTop: '1rem',
                marginTop: '1rem'
              }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  marginBottom: '0.5rem'
                }}>
                  <span>Daily Rate:</span>
                  <span>₹{vehicle.price}</span>
                </div>
                
                {getDays() > 0 && (
                  <>
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between',
                      marginBottom: '0.5rem'
                    }}>
                      <span>Duration:</span>
                      <span>{getDays()} days</span>
                    </div>
                    
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between',
                      marginBottom: '0.5rem',
                      fontWeight: '700',
                      fontSize: '1.1rem',
                      color: '#667eea'
                    }}>
                      <span>Total:</span>
                      <span>₹{calculateTotalPrice()}</span>
                    </div>
                  </>
                )}
              </div>
              
              {/* Features */}
              <div style={{ marginTop: '1rem' }}>
                <h4 style={{ marginBottom: '0.5rem', color: '#333' }}>Included Features</h4>
                <ul style={{ 
                  listStyle: 'none', 
                  padding: 0, 
                  margin: 0,
                  fontSize: '0.9rem'
                }}>
                  {vehicle.features.map((feature, index) => (
                    <li key={index} style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '0.5rem',
                      marginBottom: '0.25rem'
                    }}>
                      <FaCheckCircle style={{ color: '#4ade80', fontSize: '0.8rem' }} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ModernCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
