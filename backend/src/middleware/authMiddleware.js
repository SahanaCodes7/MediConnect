const jwt = require('jsonwebtoken');

/**
 * Authentication middleware
 * Verifies JWT token and optionally checks user role
 * @param {string|string[]} roles - Optional role(s) required to access the route
 * @returns {Function} Express middleware function
 */
const auth = (roles = []) => {
  if (typeof roles === 'string') {
    roles = [roles];
  }

  return (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token provided. Please login.' });
    }

    const token = authHeader.split(' ')[1];

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'devsecret');
      
      // Ensure decoded user object is always available
      req.user = {
        id: decoded.id,
        role: decoded.role,
        name: decoded.name,
        email: decoded.email
      };

      // Check role-based access if roles specified
      if (roles.length && !roles.includes(decoded.role)) {
        return res.status(403).json({ message: `Access denied. Required role: ${roles.join(' or ')}` });
      }

      next();
    } catch (err) {
      if (err.name === 'TokenExpiredError') {
        return res.status(401).json({ message: 'Token has expired. Please login again.' });
      }
      return res.status(401).json({ message: 'Invalid token. Please login.' });
    }
  };
};

module.exports = auth;