const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Verify JWT token
exports.authenticate = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No token provided.'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid token. User not found.'
      });
    }

    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Account is deactivated.'
      });
    }

    if (user.isBanned) {
      return res.status(401).json({
        success: false,
        message: 'Account is banned.'
      });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Invalid token.'
    });
  }
};

// Check if user has required role
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Insufficient permissions.'
      });
    }
    next();
  };
};

// Check if user is admin
exports.isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Admin privileges required.'
    });
  }
  next();
};

// Check if user is staff or admin
exports.isStaff = (req, res, next) => {
  if (!['admin', 'staff'].includes(req.user.role)) {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Staff privileges required.'
    });
  }
  next();
};

// Check if user owns the resource or is admin
exports.isOwnerOrAdmin = (resourceUserId) => {
  return (req, res, next) => {
    if (req.user.role === 'admin' || req.user._id.toString() === resourceUserId) {
      return next();
    }
    
    return res.status(403).json({
      success: false,
      message: 'Access denied. You can only access your own resources.'
    });
  };
};

// Check if user has completed KYC
exports.requireKYC = (req, res, next) => {
  if (req.user.kyc.status !== 'approved') {
    return res.status(403).json({
      success: false,
      message: 'KYC verification required to access this resource.'
    });
  }
  next();
};

// Check if user has verified phone
exports.requirePhoneVerification = (req, res, next) => {
  if (!req.user.isPhoneVerified) {
    return res.status(403).json({
      success: false,
      message: 'Phone verification required to access this resource.'
    });
  }
  next();
};

// Check if user has verified email
exports.requireEmailVerification = (req, res, next) => {
  if (!req.user.isEmailVerified) {
    return res.status(403).json({
      success: false,
      message: 'Email verification required to access this resource.'
    });
  }
  next();
};

// Optional authentication (doesn't fail if no token)
exports.optionalAuth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return next();
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (user && user.isActive && !user.isBanned) {
      req.user = user;
    }

    next();
  } catch (error) {
    // Continue without authentication
    next();
  }
};

// Rate limiting for specific users
exports.userRateLimit = (maxRequests = 100, windowMs = 15 * 60 * 1000) => {
  const userRequests = new Map();
  
  return (req, res, next) => {
    const userId = req.user?._id?.toString();
    
    if (!userId) {
      return next();
    }
    
    const now = Date.now();
    const userKey = `${userId}:${Math.floor(now / windowMs)}`;
    
    const requests = userRequests.get(userKey) || 0;
    
    if (requests >= maxRequests) {
      return res.status(429).json({
        success: false,
        message: 'Too many requests. Please try again later.'
      });
    }
    
    userRequests.set(userKey, requests + 1);
    
    // Clean up old entries
    setTimeout(() => {
      userRequests.delete(userKey);
    }, windowMs);
    
    next();
  };
};

// Two-factor authentication check
exports.requireTwoFactor = (req, res, next) => {
  if (req.user.twoFactorAuth.enabled) {
    const twoFactorToken = req.header('X-2FA-Token');
    
    if (!twoFactorToken) {
      return res.status(401).json({
        success: false,
        message: 'Two-factor authentication required.'
      });
    }
    
    // Verify 2FA token (implement based on your 2FA library)
    // This is a placeholder - implement actual 2FA verification
    const speakeasy = require('speakeasy');
    
    const verified = speakeasy.totp.verify({
      secret: req.user.twoFactorAuth.secret,
      encoding: 'base32',
      token: twoFactorToken,
      window: 1
    });
    
    if (!verified) {
      return res.status(401).json({
        success: false,
        message: 'Invalid two-factor authentication code.'
      });
    }
  }
  
  next();
};

// Log user activity
exports.logActivity = (activity) => {
  return (req, res, next) => {
    // Log user activity for audit trail
    if (req.user) {
      const activityLog = {
        userId: req.user._id,
        activity: activity,
        timestamp: new Date(),
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        method: req.method,
        path: req.path,
        params: req.params,
        query: req.query
      };
      
      // Save to database or logging service
      // Implementation depends on your logging strategy
      console.log('User Activity:', activityLog);
    }
    
    next();
  };
};

// Session management
exports.validateSession = async (req, res, next) => {
  try {
    if (req.user) {
      // Check if user's session is still valid
      const lastActivity = req.session.lastActivity;
      const maxInactiveTime = 30 * 60 * 1000; // 30 minutes
      
      if (lastActivity && (Date.now() - lastActivity) > maxInactiveTime) {
        req.session.destroy();
        return res.status(401).json({
          success: false,
          message: 'Session expired due to inactivity.'
        });
      }
      
      req.session.lastActivity = Date.now();
    }
    
    next();
  } catch (error) {
    next();
  }
};

module.exports = exports;
