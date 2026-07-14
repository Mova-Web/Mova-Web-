const ApiError = require('../utils/ApiError');

/**
 * Restricts a route to authenticated admins only.
 * Must run after `authenticate`.
 */
const requireAdmin = (req, res, next) => {
  if (req.authType !== 'admin' || !req.admin) {
    return next(ApiError.forbidden('Admin access required'));
  }
  next();
};

/** Restricts a route to authenticated customers only. */
const requireUser = (req, res, next) => {
  if (req.authType !== 'user' || !req.user) {
    return next(ApiError.forbidden('Customer access required'));
  }
  next();
};

/** Restricts a route to super_admin role specifically (e.g. managing other admins). */
const requireSuperAdmin = (req, res, next) => {
  if (req.authType !== 'admin' || !req.admin || req.admin.role !== 'super_admin') {
    return next(ApiError.forbidden('Super admin access required'));
  }
  next();
};

module.exports = { requireAdmin, requireUser, requireSuperAdmin };
