import React from 'react';
import { motion } from 'framer-motion';

const ModernCard = ({ 
  children, 
  className = '', 
  variant = 'default',
  hover = false,
  padding = 'default',
  shadow = 'default',
  onClick,
  ...props 
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'elevated':
        return {
          background: 'var(--bg-glass)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.25)',
          boxShadow: 'var(--shadow-xl)'
        };
      case 'gradient':
        return {
          background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
          color: 'var(--text-white)',
          border: 'none'
        };
      case 'feature':
        return {
          background: 'var(--bg-glass)',
          backdropFilter: 'blur(16px)',
          border: '2px solid var(--primary-color)',
          boxShadow: '0 0 20px rgba(99, 102, 241, 0.2)'
        };
      case 'success':
        return {
          background: 'var(--bg-glass)',
          backdropFilter: 'blur(16px)',
          border: '2px solid var(--success-color)',
          boxShadow: '0 0 20px rgba(16, 185, 129, 0.2)'
        };
      case 'warning':
        return {
          background: 'var(--bg-glass)',
          backdropFilter: 'blur(16px)',
          border: '2px solid var(--warning-color)',
          boxShadow: '0 0 20px rgba(245, 158, 11, 0.2)'
        };
      case 'danger':
        return {
          background: 'var(--bg-glass)',
          backdropFilter: 'blur(16px)',
          border: '2px solid var(--danger-color)',
          boxShadow: '0 0 20px rgba(239, 68, 68, 0.2)'
        };
      default:
        return {
          background: 'var(--bg-glass)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.18)',
          boxShadow: 'var(--shadow-lg)'
        };
    }   
  };

  const getPaddingStyles = () => {
    switch (padding) {
      case 'none':
        return { padding: 0 };
      case 'small':
        return { padding: 'var(--spacing-md)' };
      case 'large':
        return { padding: 'var(--spacing-xl)' };
      case 'xl':
        return { padding: 'var(--spacing-2xl)' };
      default:
        return { padding: 'var(--spacing-lg)' };
    }
  };

  const getShadowStyles = () => {
    switch (shadow) {
      case 'none':
        return { boxShadow: 'none' };
      case 'small':
        return { boxShadow: 'var(--shadow-sm)' };
      case 'large':
        return { boxShadow: 'var(--shadow-lg)' };
      case 'xl':
        return { boxShadow: 'var(--shadow-xl)' };
      default:
        return { boxShadow: 'var(--shadow-md)' };
    }
  };

  const variantStyles = getVariantStyles();
  const paddingStyles = getPaddingStyles();
  const shadowStyles = getShadowStyles();

  const baseStyles = {
    borderRadius: 'var(--radius-xl)',
    transition: 'all var(--transition-normal)',
    cursor: onClick ? 'pointer' : 'default',
    ...variantStyles,
    ...paddingStyles,
    ...shadowStyles
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    },
    hover: hover ? {
      y: -4,
      scale: 1.02,
      transition: { duration: 0.2 }
    } : {}
  };

  return (
    <motion.div 
      className={`modern-card ${className}`}
      style={baseStyles}
      onClick={onClick}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={hover ? "hover" : {}}
      {...props}
    >
      {children}
    </motion.div>
  );
};

const CardHeader = ({ children, className = '', ...props }) => (
  <div 
    className={`mb-4 ${className}`} 
    style={{ marginBottom: 'var(--spacing-lg)' }}
    {...props}
  >
    {children}
  </div>
);

const CardTitle = ({ children, className = '', as: Component = 'h3', ...props }) => (
  <Component 
    className={`text-lg font-semibold ${className}`} 
    style={{ 
      color: 'var(--text-primary)',
      fontSize: '1.125rem',
      fontWeight: '600',
      marginBottom: 'var(--spacing-sm)'
    }} 
    {...props}
  >
    {children}
  </Component>
);

const CardSubtitle = ({ children, className = '', ...props }) => (
  <p 
    className={`text-sm ${className}`} 
    style={{ 
      color: 'var(--text-muted)',
      fontSize: '0.875rem',
      lineHeight: '1.5'
    }} 
    {...props}
  >
    {children}
  </p>
);

const CardContent = ({ children, className = '', ...props }) => (
  <div className={`${className}`} {...props}>
    {children}
  </div>
);

const CardFooter = ({ children, className = '', ...props }) => (
  <div 
    className={`mt-4 pt-4 border-t ${className}`} 
    style={{ 
      borderColor: 'rgba(255, 255, 255, 0.18)',
      marginTop: 'var(--spacing-lg)',
      paddingTop: 'var(--spacing-lg)'
    }} 
    {...props}
  >
    {children}
  </div>
);

ModernCard.Header = CardHeader;
ModernCard.Title = CardTitle;
ModernCard.Subtitle = CardSubtitle;
ModernCard.Content = CardContent;
ModernCard.Footer = CardFooter;

export default ModernCard; 