const bcrypt = require('bcryptjs');
const { User, Admin, RefreshToken } = require('../models');
const ApiError = require('../utils/ApiError');
const env = require('../config/env');
const {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
  generateTokenId,
} = require('../utils/tokens');

const REFRESH_TTL_MS = 7 * 24 * 60 * 60 * 1000; // aligned with default JWT_REFRESH_EXPIRES_IN=7d

/** Issues a fresh access+refresh token pair and persists the refresh token record. */
const issueTokens = async ({ id, type, role }, meta = {}) => {
  const tokenId = generateTokenId();
  const accessToken = generateAccessToken({ sub: id, type, role });
  const refreshToken = generateRefreshToken({ sub: id, type, tokenId });

  await RefreshToken.create({
    tokenId,
    userId: id,
    userType: type,
    expiresAt: new Date(Date.now() + REFRESH_TTL_MS),
    userAgent: meta.userAgent || null,
    ipAddress: meta.ip || null,
  });

  return { accessToken, refreshToken };
};

const registerCustomer = async (payload) => {
  const existing = await User.findOne({ where: { email: payload.email } });
  if (existing) throw ApiError.conflict('An account with this email already exists');

  const hashed = await bcrypt.hash(payload.password, env.bcryptSaltRounds);
  const user = await User.create({
    firstName: payload.firstName,
    lastName: payload.lastName,
    email: payload.email,
    password: hashed,
    phone: payload.phone || null,
  });

  return user;
};

const loginCustomer = async (email, password, meta) => {
  const user = await User.scope('withPassword').findOne({ where: { email } });
  if (!user || !user.isActive) throw ApiError.unauthorized('Invalid email or password');

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw ApiError.unauthorized('Invalid email or password');

  const tokens = await issueTokens({ id: user.id, type: 'user' }, meta);
  const { password: _pw, ...safeUser } = user.toJSON();
  return { user: safeUser, ...tokens };
};

const loginAdmin = async (email, password, meta) => {
  const admin = await Admin.scope('withPassword').findOne({ where: { email } });
  if (!admin || !admin.isActive) throw ApiError.unauthorized('Invalid email or password');

  const match = await bcrypt.compare(password, admin.password);
  if (!match) throw ApiError.unauthorized('Invalid email or password');

  const tokens = await issueTokens({ id: admin.id, type: 'admin', role: admin.role }, meta);
  const { password: _pw, ...safeAdmin } = admin.toJSON();
  return { admin: safeAdmin, ...tokens };
};

/** Rotates a refresh token: verifies it, revokes the old one, issues a new pair. */
const refresh = async (refreshTokenValue, meta) => {
  if (!refreshTokenValue) throw ApiError.unauthorized('Refresh token missing');

  let payload;
  try {
    payload = verifyRefreshToken(refreshTokenValue);
  } catch (err) {
    throw ApiError.unauthorized('Invalid or expired refresh token');
  }

  const stored = await RefreshToken.findOne({ where: { tokenId: payload.tokenId } });
  if (!stored || stored.revokedAt || stored.expiresAt < new Date()) {
    throw ApiError.unauthorized('Refresh token is no longer valid');
  }

  // Rotate: revoke the used token so it cannot be replayed.
  stored.revokedAt = new Date();
  await stored.save();

  let role;
  if (payload.type === 'admin') {
    const admin = await Admin.findByPk(payload.sub);
    if (!admin || !admin.isActive) throw ApiError.unauthorized('Admin account not found or inactive');
    role = admin.role;
  } else {
    const user = await User.findByPk(payload.sub);
    if (!user || !user.isActive) throw ApiError.unauthorized('User account not found or inactive');
  }

  return issueTokens({ id: payload.sub, type: payload.type, role }, meta);
};

/** Revokes a single refresh token (logout on this device). */
const logout = async (refreshTokenValue) => {
  if (!refreshTokenValue) return;
  try {
    const payload = verifyRefreshToken(refreshTokenValue);
    await RefreshToken.update(
      { revokedAt: new Date() },
      { where: { tokenId: payload.tokenId, revokedAt: null } }
    );
  } catch (err) {
    // Token already invalid/expired — nothing to revoke, logout is idempotent.
  }
};

module.exports = { registerCustomer, loginCustomer, loginAdmin, refresh, logout };
