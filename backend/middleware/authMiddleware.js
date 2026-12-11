const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Protects routes by verifying the Bearer JWT in the Authorization header.
 * Attaches the authenticated user (without password) to req.user.
 */
const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    res.status(401);
    return next(new Error('Not authorized. No authentication token provided.'));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      res.status(401);
      return next(new Error('Not authorized. User account no longer exists.'));
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401);
    return next(new Error('Not authorized. Invalid or expired token.'));
  }
};

/**
 * Role-based authorization middleware.
 * Usage: authorize('donor'), authorize('admin'), authorize('donor', 'admin')
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      res.status(403);
      return next(
        new Error(
          `Access denied. Role '${req.user?.role || 'unknown'}' is not permitted to perform this action.`
        )
      );
    }
    next();
  };
};

module.exports = { protect, authorize };
