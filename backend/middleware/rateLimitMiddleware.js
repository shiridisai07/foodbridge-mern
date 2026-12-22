/**
 * Lightweight in-memory rate limiter for authentication routes.
 * Protects login and registration endpoints against brute-force attempts.
 */
const createRateLimiter = ({ windowMs = 15 * 60 * 1000, max = 20 } = {}) => {
  const hits = new Map();

  return (req, res, next) => {
    const key = req.ip || req.socket?.remoteAddress || 'unknown';
    const now = Date.now();
    const record = hits.get(key);

    if (!record || now - record.startTime > windowMs) {
      hits.set(key, { count: 1, startTime: now });
      return next();
    }

    record.count += 1;
    if (record.count > max) {
      return res.status(429).json({
        success: false,
        message: 'Too many authentication attempts. Please try again later.',
      });
    }

    return next();
  };
};

const authRateLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 20 });

module.exports = { createRateLimiter, authRateLimiter };
