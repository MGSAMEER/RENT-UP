import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import ModernButton from '../ui/ModernButton';
import ThemeSwitcher from '../ui/ThemeSwitcher';

const ModernNavbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Vehicles', path: '/vehicles' },
    { name: 'Map', path: '/map' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  const userMenuItems = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Profile', path: '/profile' },
    { name: 'Bookings', path: '/bookings' },
    { name: 'Favorites', path: '/favorites' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="navbar"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        background: 'var(--bg-glass)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.18)',
        padding: 'var(--spacing-md) 0',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
      }}
    >
      <div 
        className="container"
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 var(--spacing-md)'
        }}
      >
        <div 
          className="flex items-center justify-between"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '64px',
            gap: 'var(--spacing-md)'
          }}
        >
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--spacing-sm)',
              flexShrink: 0
            }}
          >
            <Link 
              to="/" 
              className="flex items-center"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-sm)',
                textDecoration: 'none'
              }}
            >
              <span className="logo-placeholder" aria-label="RENTup Logo">R</span>
              <span 
                className="logo-text"
                style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: 'var(--text-primary)',
                  fontFamily: 'Inter, sans-serif',
                  letterSpacing: '-0.025em'
                }}
              >
                RENTup
              </span>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div 
            className="hidden md:flex items-center"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--spacing-xl)',
              flex: 1,
              justifyContent: 'center'
            }}
          >
            {navItems.map((item) => (
              <motion.div
                key={item.name}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to={item.path}
                  className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
                  style={{
                    color: isActive(item.path) ? 'var(--primary-color)' : 'var(--text-primary)',
                    textDecoration: 'none',
                    fontWeight: '500',
                    padding: 'var(--spacing-sm) var(--spacing-md)',
                    borderRadius: 'var(--radius-md)',
                    transition: 'all var(--transition-normal)',
                    background: isActive(item.path) ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                    display: 'block',
                    whiteSpace: 'nowrap'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive(item.path)) {
                      e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive(item.path)) {
                      e.target.style.background = 'transparent';
                    }
                  }}
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Right Side */}
          <div 
            className="flex items-center"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--spacing-md)',
              flexShrink: 0
            }}
          >
            <ThemeSwitcher />
            
            {user ? (
              <div className="relative">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={toggleMobileMenu}
                  className="user-menu-button"
                  style={{
                    background: 'var(--bg-glass)',
                    border: '1px solid rgba(255, 255, 255, 0.18)',
                    borderRadius: 'var(--radius-lg)',
                    padding: 'var(--spacing-sm) var(--spacing-md)',
                    color: 'var(--text-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-sm)',
                    cursor: 'pointer',
                    backdropFilter: 'blur(16px)'
                  }}
                >
                  <div 
                    className="user-avatar"
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, var(--primary-color), var(--accent-color))',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.875rem',
                      fontWeight: '600'
                    }}
                  >
                    {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <span className="hidden sm:block" style={{ color: 'var(--text-primary)' }}>{user.name || 'User'}</span>
                  <svg 
                    width="16" 
                    height="16" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    style={{
                      transform: isMobileMenuOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform var(--transition-normal)'
                    }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </motion.button>

                {/* User Dropdown Menu */}
                <AnimatePresence>
                  {isMobileMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="user-dropdown"
                      style={{
                        position: 'absolute',
                        top: '100%',
                        right: 0,
                        marginTop: 'var(--spacing-sm)',
                        background: 'var(--bg-glass)',
                        backdropFilter: 'blur(16px)',
                        border: '1px solid rgba(255, 255, 255, 0.18)',
                        borderRadius: 'var(--radius-lg)',
                        padding: 'var(--spacing-sm)',
                        minWidth: '200px',
                        boxShadow: 'var(--shadow-lg)'
                      }}
                    >
                      {userMenuItems.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          className="dropdown-item"
                          style={{
                            display: 'block',
                            padding: 'var(--spacing-sm) var(--spacing-md)',
                            color: 'var(--text-primary)',
                            textDecoration: 'none',
                            borderRadius: 'var(--radius-md)',
                            transition: 'all var(--transition-normal)',
                            marginBottom: 'var(--spacing-xs)'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.background = 'transparent';
                          }}
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                      <div 
                        style={{
                          borderTop: '1px solid rgba(255, 255, 255, 0.18)',
                          margin: 'var(--spacing-sm) 0',
                          paddingTop: 'var(--spacing-sm)'
                        }}
                      />
                      <button
                        onClick={handleLogout}
                        className="dropdown-item"
                        style={{
                          display: 'block',
                          width: '100%',
                          textAlign: 'left',
                          padding: 'var(--spacing-sm) var(--spacing-md)',
                          color: 'var(--danger-color)',
                          background: 'transparent',
                          border: 'none',
                          borderRadius: 'var(--radius-md)',
                          cursor: 'pointer',
                          transition: 'all var(--transition-normal)'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.background = 'rgba(239, 68, 68, 0.1)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.background = 'transparent';
                        }}
                      >
                        Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div 
                className="flex items-center"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--spacing-sm)'
                }}
              >
                <ModernButton
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate('/login')}
                  style={{
                    padding: 'var(--spacing-sm) var(--spacing-md)',
                    minWidth: '80px'
                  }}
                >
                  Login
                </ModernButton>
                <ModernButton
                  variant="primary"
                  size="sm"
                  onClick={() => navigate('/register')}
                  style={{
                    padding: 'var(--spacing-sm) var(--spacing-md)',
                    minWidth: '80px'
                  }}
                >
                  Sign Up
                </ModernButton>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden mobile-menu-button"
              style={{
                background: 'var(--bg-glass)',
                border: '1px solid rgba(255, 255, 255, 0.18)',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--spacing-sm)',
                color: 'var(--text-primary)',
                cursor: 'pointer',
                backdropFilter: 'blur(16px)'
              }}
            >
              <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mobile-menu"
              style={{
                marginTop: 'var(--spacing-md)',
                padding: 'var(--spacing-md)',
                background: 'var(--bg-glass)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(255, 255, 255, 0.18)',
                borderRadius: 'var(--radius-lg)'
              }}
            >
              <div className="flex flex-col gap-md">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className="mobile-nav-link"
                    style={{
                      color: isActive(item.path) ? 'var(--primary-color)' : 'var(--text-primary)',
                      textDecoration: 'none',
                      padding: 'var(--spacing-sm)',
                      borderRadius: 'var(--radius-md)',
                      background: isActive(item.path) ? 'rgba(59, 130, 246, 0.1)' : 'transparent'
                    }}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default ModernNavbar; 