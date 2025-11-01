import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';

const ModernButton = forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  icon,
  iconPosition = 'left',
  className = '',
  ...props
}, ref) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary':
        return {
          background: 'var(--bg-glass)',
          color: 'var(--text-primary)',
          border: '2px solid var(--border-color)'
        };
      case 'outline':
        return {
          background: 'transparent',
          color: 'var(--primary-color)',
          border: '2px solid var(--primary-color)'
        };
      case 'ghost':
        return {
          background: 'transparent',
          color: 'var(--text-primary)',
          border: 'none'
        };
      case 'danger':
        return {
          background: 'var(--danger-color)',
          color: 'var(--text-white)',
          border: 'none'
        };
      case 'success':
        return {
          background: 'var(--success-color)',
          color: 'var(--text-white)',
          border: 'none'
        };
      case 'warning':
        return {
          background: 'var(--warning-color)',
          color: 'var(--text-white)',
          border: 'none'
        };
      default:
        return {
          background: 'var(--primary-color)',
          color: 'var(--text-white)',
          border: 'none'
        };
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return {
          padding: 'var(--spacing-sm) var(--spacing-md)',
          fontSize: '0.875rem',
          minHeight: '36px'
        };
      case 'lg':
        return {
          padding: 'var(--spacing-lg) var(--spacing-2xl)',
          fontSize: '1.125rem',
          minHeight: '56px'
        };
      case 'xl':
        return {
          padding: 'var(--spacing-xl) var(--spacing-2xl)',
          fontSize: '1.25rem',
          minHeight: '64px'
        };
      default:
        return {
          padding: 'var(--spacing-md) var(--spacing-xl)',
          fontSize: '1rem',
          minHeight: '48px'
        };
    }
  };

  const variantStyles = getVariantStyles();
  const sizeStyles = getSizeStyles();
  const isDisabled = disabled || loading;

  const buttonVariants = {
    hover: {
      scale: 1.02,
      y: -2,
      transition: { duration: 0.2 }
    },
    tap: {
      scale: 0.98,
      y: 0,
      transition: { duration: 0.1 }
    }
  };

  const baseStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--spacing-sm)',
    borderRadius: 'var(--radius-lg)',
    fontWeight: '500',
    textDecoration: 'none',
    cursor: isDisabled ? 'not-allowed' : 'pointer',
    transition: 'all var(--transition-normal)',
    position: 'relative',
    overflow: 'hidden',
    width: fullWidth ? '100%' : 'auto',
    opacity: isDisabled ? 0.6 : 1,
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    ...variantStyles,
    ...sizeStyles
  };

  return (
    <motion.button
      ref={ref}
      disabled={isDisabled}
      variants={buttonVariants}
      whileHover={!isDisabled ? "hover" : {}}
      whileTap={!isDisabled ? "tap" : {}}
      style={baseStyles}
      className={`modern-button ${className}`}
      {...props}
    >
      {loading && (
        <div 
          style={{
            width: '16px',
            height: '16px',
            border: '2px solid transparent',
            borderTop: '2px solid currentColor',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }}
        />
      )}
      
      {!loading && icon && iconPosition === 'left' && (
        <span>{icon}</span>
      )}
      
      {children}
      
      {!loading && icon && iconPosition === 'right' && (
        <span>{icon}</span>
      )}
    </motion.button>
  );
});

ModernButton.displayName = 'ModernButton';

export default ModernButton; 