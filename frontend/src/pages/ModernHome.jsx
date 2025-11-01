import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaSearch, FaMapMarkerAlt, FaCalendarAlt, FaUsers, FaCar, FaHeadset, FaStar, FaArrowRight } from 'react-icons/fa';
import ModernCard from '../components/ui/ModernCard';
import ModernButton from '../components/ui/ModernButton';
import ModernInput from '../components/ui/ModernInput';
import ChatWindow from '../components/chat/ChatWindow';
// import UserCard from '../components/ui/UserCard'; // Currently unused

const ModernHome = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showChat, setShowChat] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      text: 'Hello! Welcome to RENTup. How can I help you today?',
      sender: 'bot',
      timestamp: new Date(Date.now() - 60000)
    }
  ]);

  const handleSendMessage = (message) => {
    const newMessage = {
      id: Date.now(),
      text: message,
      sender: 'user',
      timestamp: new Date()
    };
    
    setChatMessages(prev => [...prev, newMessage]);
    
    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: 'Thanks for your message! Our team will get back to you soon.',
        sender: 'bot',
        timestamp: new Date()
      };
      setChatMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const featuredVehicles = [
    {
      id: 1,
      name: 'Tesla Model 3',
      image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400',
      price: '$89/day',
      rating: 4.8,
      location: 'San Francisco, CA'
    },
    {
      id: 2,
      name: 'BMW X5',
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400',
      price: '$120/day',
      rating: 4.6,
      location: 'Los Angeles, CA'
    },
    {
      id: 3,
      name: 'Mercedes C-Class',
      image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400',
      price: '$95/day',
      rating: 4.7,
      location: 'New York, NY'
    }
  ];

  const stats = [
    { label: 'Happy Customers', value: '10K+', icon: '😊' },
    { label: 'Vehicles Available', value: '500+', icon: '🚗' },
    { label: 'Cities Covered', value: '50+', icon: '🌆' },
    { label: '5-Star Reviews', value: '98%', icon: '⭐' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="modern-home">
      {/* Hero Section */}
      <section 
        className="hero-section"
        style={{
          minHeight: '80vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 'var(--spacing-2xl) var(--spacing-lg)',
          textAlign: 'center'
        }}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="container"
        >
          <motion.h1
            variants={itemVariants}
            className="hero-title"
            style={{
              fontSize: '3.5rem',
              fontWeight: '800',
              color: 'var(--text-white)',
              marginBottom: 'var(--spacing-lg)',
              fontFamily: 'Sora, sans-serif',
              lineHeight: 1.2
            }}
          >
            Rent Your Dream Car
            <br />
            <span style={{ background: 'linear-gradient(135deg, #ff6b6b, #feca57)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Anywhere, Anytime
            </span>
          </motion.h1>
          
          <motion.p
            variants={itemVariants}
            className="hero-subtitle"
            style={{
              fontSize: '1.25rem',
              color: 'var(--text-muted)',
              marginBottom: 'var(--spacing-xl)',
              maxWidth: '600px',
              marginLeft: 'auto',
              marginRight: 'auto'
            }}
          >
            Experience the freedom of the open road with our premium vehicle rental service. 
            Choose from thousands of cars across the country.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="search-section"
            style={{ marginBottom: 'var(--spacing-xl)' }}
          >
            <ModernCard
              variant="default"
              padding="lg"
              className="search-card"
              style={{ 
                maxWidth: '600px', 
                margin: '0 auto',
                borderRadius: '15px',
                boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)'
              }}
            >
              <div className="flex gap-md">
                <div className="flex-1">
                  <ModernInput
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for your dream car..."
                    icon={<FaSearch style={{ color: '#667eea' }} />}
                  />
                </div>
                <ModernButton
                  variant="primary"
                  size="lg"
                  onClick={() => window.location.href = `/vehicles?query=${encodeURIComponent(searchQuery)}`}
                >
                  Search Cars
                </ModernButton>
              </div>
            </ModernCard>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="hero-actions"
          >
            <div className="flex gap-md justify-center">
              <ModernButton
                variant="secondary"
                size="lg"
                onClick={() => setShowChat(true)}
              >
                Get Help
              </ModernButton>
              <Link to="/register">
                <ModernButton
                  variant="primary"
                  size="lg"
                >
                  Get Started
                </ModernButton>
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section 
        className="stats-section"
        style={{
          padding: 'var(--spacing-2xl) var(--spacing-lg)',
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)'
        }}
      >
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-lg"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div 
                  className="stat-icon"
                  style={{
                    fontSize: '3rem',
                    marginBottom: 'var(--spacing-sm)'
                  }}
                >
                  {stat.icon}
                </div>
                <div 
                  className="stat-value"
                  style={{
                    fontSize: '2rem',
                    fontWeight: '700',
                    color: 'var(--text-white)',
                    marginBottom: 'var(--spacing-xs)'
                  }}
                >
                  {stat.value}
                </div>
                <div 
                  className="stat-label"
                  style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.875rem'
                  }}
                >
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Vehicles */}
      <section 
        className="featured-section"
        style={{
          padding: 'var(--spacing-2xl) var(--spacing-lg)'
        }}
      >
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-xl"
          >
            <h2 
              className="section-title"
              style={{
                fontSize: '2.5rem',
                fontWeight: '700',
                color: 'var(--text-white)',
                marginBottom: 'var(--spacing-md)',
                fontFamily: 'Sora, sans-serif'
              }}
            >
              Featured Vehicles
            </h2>
            <p 
              className="section-subtitle"
                          style={{
              color: 'var(--text-muted)',
              fontSize: '1.125rem'
            }}
            >
              Discover our most popular rental cars
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-lg"
          >
            {featuredVehicles.map((vehicle, index) => (
              <motion.div
                key={vehicle.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <ModernCard
                  variant="default"
                  hover={true}
                  className="vehicle-card"
                  onClick={() => window.location.href = `/vehicles/${vehicle.id}`}
                >
                  <div 
                    className="vehicle-image"
                    style={{
                      height: '200px',
                      borderRadius: 'var(--radius-lg)',
                      overflow: 'hidden',
                      marginBottom: 'var(--spacing-md)'
                    }}
                  >
                    <img 
                      src={vehicle.image} 
                      alt={vehicle.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  </div>
                  
                  <h3 
                    className="vehicle-name"
                    style={{
                      fontSize: '1.25rem',
                      fontWeight: '600',
                      color: 'var(--text-white)',
                      marginBottom: 'var(--spacing-sm)'
                    }}
                  >
                    {vehicle.name}
                  </h3>
                  
                  <div className="vehicle-details">
                    <p 
                      className="vehicle-location"
                      style={{
                        color: 'var(--text-muted)',
                        fontSize: '0.875rem',
                        marginBottom: 'var(--spacing-sm)'
                      }}
                    >
                      📍 {vehicle.location}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span 
                        className="vehicle-price"
                        style={{
                          fontSize: '1.125rem',
                          fontWeight: '600',
                          color: 'var(--primary-color)'
                        }}
                      >
                        {vehicle.price}
                      </span>
                      <span 
                        className="vehicle-rating"
                        style={{
                          color: 'var(--text-muted)',
                          fontSize: '0.875rem'
                        }}
                      >
                        ⭐ {vehicle.rating}
                      </span>
                    </div>
                  </div>
                </ModernCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Chat Widget */}
      {showChat && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="chat-widget"
          style={{
            position: 'fixed',
            bottom: 'var(--spacing-lg)',
            right: 'var(--spacing-lg)',
            width: '400px',
            height: '500px',
            zIndex: 1000
          }}
        >
          <ChatWindow
            messages={chatMessages}
            onSendMessage={handleSendMessage}
            loading={false}
          />
          <ModernButton
            variant="danger"
            size="sm"
            onClick={() => setShowChat(false)}
            style={{
              position: 'absolute',
              top: '-10px',
              right: '-10px',
              borderRadius: '50%',
              width: '30px',
              height: '30px',
              padding: 0
            }}
          >
            ✕
          </ModernButton>
        </motion.div>
      )}

      {/* Floating Chat Button */}
      {!showChat && (
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowChat(true)}
          className="floating-chat-button"
          style={{
            position: 'fixed',
            bottom: 'var(--spacing-lg)',
            right: 'var(--spacing-lg)',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--primary-color), var(--accent-color))',
            border: 'none',
            color: 'var(--text-white)',
            fontSize: '1.5rem',
            cursor: 'pointer',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
            zIndex: 999
          }}
        >
          💬
        </motion.button>
      )}
    </div>
  );
};

export default ModernHome; 