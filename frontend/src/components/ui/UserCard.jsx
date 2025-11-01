import React from 'react';
import { motion } from 'framer-motion';
import ModernCard from './ModernCard';

const UserCard = ({ 
  user, 
  onClick, 
  showActions = false, 
  onEdit, 
  onDelete,
  variant = 'default',
  className = '' 
}) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'var(--success-color)';
      case 'inactive':
        return 'var(--warning-color)';
      case 'suspended':
        return 'var(--danger-color)';
      default:
        return 'var(--text-muted)';
    }
  };

  const getStatusText = (status) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.3 }
    },
    hover: {
      y: -5,
      transition: { duration: 0.2 }
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={onClick ? "hover" : {}}
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      <ModernCard
        variant={variant}
        hover={!!onClick}
        className={className}
      >
        <div className="flex items-start gap-lg">
          {/* User Avatar */}
          <div 
            className="user-avatar"
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--primary-color), var(--accent-color))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-white)',
              fontSize: '1.5rem',
              fontWeight: '600',
              flexShrink: 0
            }}
          >
            {user.avatar ? (
              <img 
                src={user.avatar} 
                alt={user.name}
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  objectFit: 'cover'
                }}
              />
            ) : (
              user.name ? user.name.charAt(0).toUpperCase() : 'U'
            )}
          </div>

          {/* User Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-2">
              <h3 
                className="font-semibold truncate"
                style={{ color: 'var(--text-white)' }}
              >
                {user.name || 'Unknown User'}
              </h3>
              {user.status && (
                <span 
                  className="status-badge"
                  style={{
                    padding: 'var(--spacing-xs) var(--spacing-sm)',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '0.75rem',
                    fontWeight: '500',
                    background: `${getStatusColor(user.status)}20`,
                    color: getStatusColor(user.status),
                    border: `1px solid ${getStatusColor(user.status)}40`
                  }}
                >
                  {getStatusText(user.status)}
                </span>
              )}
            </div>

            {user.email && (
              <p 
                className="text-sm mb-1 truncate"
                style={{ color: 'var(--text-light)' }}
              >
                {user.email}
              </p>
            )}

            {user.phone && (
              <p 
                className="text-sm mb-2 truncate"
                style={{ color: 'var(--text-light)' }}
              >
                {user.phone}
              </p>
            )}

            {user.bio && (
              <p 
                className="text-sm line-clamp-2"
                style={{ 
                  color: 'var(--text-light)',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden'
                }}
              >
                {user.bio}
              </p>
            )}

            {/* User Stats */}
            {user.stats && (
              <div className="flex gap-md mt-3">
                {user.stats.bookings && (
                  <div className="stat-item">
                    <span 
                      className="stat-value"
                      style={{ 
                        color: 'var(--text-white)', 
                        fontWeight: '600',
                        fontSize: '0.875rem'
                      }}
                    >
                      {user.stats.bookings}
                    </span>
                    <span 
                      className="stat-label"
                      style={{ 
                        color: 'var(--text-light)', 
                        fontSize: '0.75rem'
                      }}
                    >
                      Bookings
                    </span>
                  </div>
                )}
                {user.stats.rating && (
                  <div className="stat-item">
                    <span 
                      className="stat-value"
                      style={{ 
                        color: 'var(--text-white)', 
                        fontWeight: '600',
                        fontSize: '0.875rem'
                      }}
                    >
                      {user.stats.rating}
                    </span>
                    <span 
                      className="stat-label"
                      style={{ 
                        color: 'var(--text-light)', 
                        fontSize: '0.75rem'
                      }}
                    >
                      Rating
                    </span>
                  </div>
                )}
                {user.stats.memberSince && (
                  <div className="stat-item">
                    <span 
                      className="stat-value"
                      style={{ 
                        color: 'var(--text-white)', 
                        fontWeight: '600',
                        fontSize: '0.875rem'
                      }}
                    >
                      {user.stats.memberSince}
                    </span>
                    <span 
                      className="stat-label"
                      style={{ 
                        color: 'var(--text-light)', 
                        fontSize: '0.75rem'
                      }}
                    >
                      Member
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          {showActions && (
            <div className="flex flex-col gap-sm">
              {onEdit && (
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit(user);
                  }}
                  className="action-button edit"
                  style={{
                    background: 'var(--glass-bg)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: 'var(--spacing-sm)',
                    color: 'var(--primary-color)',
                    cursor: 'pointer',
                    backdropFilter: 'blur(10px)',
                    transition: 'all var(--transition-normal)'
                  }}
                  title="Edit User"
                >
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </motion.button>
              )}
              
              {onDelete && (
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(user);
                  }}
                  className="action-button delete"
                  style={{
                    background: 'var(--glass-bg)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: 'var(--spacing-sm)',
                    color: 'var(--danger-color)',
                    cursor: 'pointer',
                    backdropFilter: 'blur(10px)',
                    transition: 'all var(--transition-normal)'
                  }}
                  title="Delete User"
                >
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </motion.button>
              )}
            </div>
          )}
        </div>
      </ModernCard>
    </motion.div>
  );
};

export default UserCard; 