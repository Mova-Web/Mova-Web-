const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const authService = require('../services/auth.service');
const env = require('../config/env');

const REFRESH_COOKIE_NAME = 'refreshToken';
const cookieOptions = {
  httpOnly: true,
  secure: env.isProd,
  sameSite: env.isProd ? 'strict' : 'lax',
  path: '/api/v1/auth',
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

const meta = (req) => ({ userAgent: req.headers['user-agent'], ip: req.ip });

const register = asyncHandler(async (req, res) => {
  const user = await authService.registerCustomer(req.body);
  new ApiResponse(201, user.toJSON(), 'Account created successfully').send(res);
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const { user, accessToken, refreshToken } = await authService.loginCustomer(email, password, meta(req));

  res.cookie(REFRESH_COOKIE_NAME, refreshToken, cookieOptions);
  new ApiResponse(200, { user, accessToken }, 'Logged in successfully').send(res);
});

const adminLogin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const { admin, accessToken, refreshToken } = await authService.loginAdmin(email, password, meta(req));

  res.cookie(REFRESH_COOKIE_NAME, refreshToken, cookieOptions);
  new ApiResponse(200, { admin, accessToken }, 'Logged in successfully').send(res);
});

const refreshToken = asyncHandler(async (req, res) => {
  const token = req.cookies?.[REFRESH_COOKIE_NAME];
  const { accessToken, refreshToken: newRefreshToken } = await authService.refresh(token, meta(req));

  res.cookie(REFRESH_COOKIE_NAME, newRefreshToken, cookieOptions);
  new ApiResponse(200, { accessToken }, 'Token refreshed').send(res);
});

const logout = asyncHandler(async (req, res) => {
  const token = req.cookies?.[REFRESH_COOKIE_NAME];
  await authService.logout(token);
  res.clearCookie(REFRESH_COOKIE_NAME, { path: '/api/v1/auth' });
  new ApiResponse(200, null, 'Logged out successfully').send(res);
});

const me = asyncHandler(async (req, res) => {
  const data = req.authType === 'admin' ? req.admin : req.user;
  new ApiResponse(200, data, 'Current session').send(res);
});

module.exports = { register, login, adminLogin, refreshToken, logout, me };
