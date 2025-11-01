import React, { useState, forwardRef } from 'react';
import { motion } from 'framer-motion';

const ModernInput = forwardRef(({
  label,
  type = 'text',
  placeholder = ' ', // Use a single space to enable :placeholder-shown
  value = '',
  onChange,
  onBlur,
  error,
  helperText,
  required = false,
  disabled = false,
  icon,
  iconPosition = 'left',
  showPasswordToggle = false,
  className = '',
  id,
  ...props
}, ref) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [inputType, setInputType] = useState(type);
  const inputId = id || `modern-input-${label?.replace(/\s+/g, '-').toLowerCase()}`;

  React.useEffect(() => {
    if (type === 'password' && showPasswordToggle) {
      setInputType(showPassword ? 'text' : 'password');
    } else {
      setInputType(type);
    }
  }, [type, showPassword, showPasswordToggle]);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleFocus = (e) => {
    setIsFocused(true);
    if (props.onFocus) props.onFocus(e);
  };

  const handleBlur = (e) => {
    setIsFocused(false);
    if (onBlur) onBlur(e);
  };

  const hasLeftIcon = icon && iconPosition === 'left';
  const hasRightIcon = icon && iconPosition === 'right';
  const hasPasswordToggle = type === 'password' && showPasswordToggle;
  const hasValue = value && value.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`input-group ${className}`}
      style={{ marginBottom: 'var(--spacing-lg)' }}
    >
      <div className="relative" style={{ width: '100%' }}>
        {/* Left Icon */}
        {hasLeftIcon && (
          <div className="input-icon" style={{ left: '0.75rem', zIndex: 2 }}>
            {icon}
          </div>
        )}
        {/* Input Field */}
        <input
          ref={ref}
          id={inputId}
          type={inputType}
          value={value}
          onChange={onChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder} // always a single space
          disabled={disabled}
          className={`input-field${hasLeftIcon ? ' has-icon' : ''} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          style={{
            paddingLeft: hasLeftIcon ? '2.5rem' : 'var(--spacing-lg)',
            paddingRight: hasPasswordToggle || hasRightIcon ? '2.5rem' : 'var(--spacing-lg)'
          }}
          {...props}
        />
        {/* Floating Label (must be after input in DOM) */}
        {label && (
          <label
            htmlFor={inputId}
            className={`floating-label${(isFocused || hasValue) ? ' floating-label-active' : ''}`}
            style={{
              left: hasLeftIcon ? '2.5rem' : '0.75rem',
              zIndex: 3,
              pointerEvents: 'none',
              background: 'transparent',
              padding: '0 var(--spacing-xs)'
            }}
          >
            {label}
            {required && <span style={{ color: 'var(--danger-color)' }}> *</span>}
          </label>
        )}
        {/* Right Icon or Password Toggle */}
        {(hasRightIcon || hasPasswordToggle) && (
          <div className="absolute" style={{ right: '0.75rem', top: '50%', transform: 'translateY(-50%)', zIndex: 2 }}>
            {hasPasswordToggle ? (
              <button
                type="button"
                tabIndex={-1}
                onClick={togglePasswordVisibility}
                className="text-white hover:text-primary-color transition-colors duration-200"
                style={{ color: 'var(--text-light)', background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
              >
                {showPassword ? (
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                  </svg>
                ) : (
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            ) : (
              <span style={{ color: 'var(--text-light)' }}>{icon}</span>
            )}
          </div>
        )}
      </div>
      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 flex items-center text-red-400 text-sm"
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" className="mr-1">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
        </motion.div>
      )}
      {/* Helper Text */}
      {!error && helperText && (
        <p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>{helperText}</p>
      )}
    </motion.div>
  );
});

ModernInput.displayName = 'ModernInput';

export default ModernInput; 