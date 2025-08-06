const jwt = require('jsonwebtoken');
const pool = require('../config/db');

// ✅ Middleware: Protect routes with JWT
const authMiddleware = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({ error: 'Access denied. No token provided.' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Query the user from PostgreSQL
    const { rows } = await pool.query(
      'SELECT id, username, email, role, first_name, last_name, avatar, is_online, last_seen, email_verified, push_notifications, email_notifications FROM users WHERE id = $1',
      [decoded.userId]
    );

    if (rows.length === 0) {
      return res.status(401).json({ error: 'Token is not valid. User not found.' });
    }

    req.user = rows[0];
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ error: 'Token is not valid.' });
    }
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token has expired.' });
    }

    console.error('Auth middleware error:', error);
    res.status(500).json({ error: 'Server error during authentication' });
  }
};

// ✅ Middleware: Require specific user role(s)
const requireRole = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const userRoles = Array.isArray(roles) ? roles : [roles];

    if (!userRoles.includes(req.user.role) && !userRoles.includes('admin')) {
      return res.status(403).json({
        error: 'Access denied. Insufficient permissions.',
        required: userRoles,
        current: req.user.role
      });
    }

    next();
  };
};

// // ✅ Middleware: Optional auth (no error if no/invalid token)
// const optionalAuth = async (req, res, next) => {
//   try {
//     const token = req.header('Authorization')?.replace('Bearer ', '');

//     if (token) {
//       const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
//       const { rows } = await pool.query(
//         'SELECT id, username, email, role, first_name, last_name, avatar, is_online, last_seen, email_verified, push_notifications, email_notifications FROM users WHERE id = $1',
//         [decoded.userId]
//       );

//       if (rows.length > 0) {
//         req.user = rows[0];
//       }
//     }

//     next();
//   } catch (_) {
//     next(); // Continue without blocking route
//   }
// };

module.exports = {
  authMiddleware,
  requireRole,
//   optionalAuth
};
