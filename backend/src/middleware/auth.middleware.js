const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { verifyAccessToken } = require('../utils/tokens');
const { User, Admin } = require('../models');

/**
 * Verifies the Bearer access token and attaches req.user (or req.admin).
 * The token payload carries { sub, type: 'user' | 'admin', role? }.
 */
const authenticate = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization;
  const token = header && header.startsWith('Bearer ') ? header.split(' ')[1] : null;

  if (!token) {
    throw ApiError.unauthorized('Authentication token missing');
  }

  let payload;
  try {
    payload = verifyAccessToken(token);
  } catch (err) {
    throw ApiError.unauthorized('Invalid or expired token');
  }

  if (payload.type === 'admin') {
    const admin = await Admin.findByPk(payload.sub);
    if (!admin || !admin.isActive) throw ApiError.unauthorized('Admin account not found or inactive');
    req.admin = admin;
    req.authType = 'admin';
  } else {
    const user = await User.findByPk(payload.sub);
    if (!user || !user.isActive) throw ApiError.unauthorized('User account not found or inactive');
    req.user = user;
    req.authType = 'user';
  }

  req.tokenPayload = payload;
  next();
});

/** Attaches req.user/req.admin if a valid token is present, but never blocks the request. */
const optionalAuthenticate = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization;
  const token = header && header.startsWith('Bearer ') ? header.split(' ')[1] : null;
  if (!token) return next();

  try {
    const payload = verifyAccessToken(token);
    if (payload.type === 'admin') {
      req.admin = await Admin.findByPk(payload.sub);
      req.authType = 'admin';
    } else {
      req.user = await User.findByPk(payload.sub);
      req.authType = 'user';
    }
  } catch (err) {
    // Silently ignore invalid tokens for optional auth
  }
  next();
});

module.exports = { authenticate, optionalAuthenticate };
