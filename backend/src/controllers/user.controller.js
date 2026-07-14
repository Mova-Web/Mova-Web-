const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const userService = require('../services/user.service');

const getAllUsers = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 20;
  const { users, meta } = await userService.listUsers({ page, limit, search: req.query.search });
  new ApiResponse(200, users, 'Users retrieved successfully', meta).send(res);
});

const getUser = asyncHandler(async (req, res) => {
  const user = await userService.getUserById(req.params.id);
  new ApiResponse(200, user, 'User retrieved successfully').send(res);
});

const toggleUserActive = asyncHandler(async (req, res) => {
  const user = await userService.toggleUserActive(req.params.id);
  new ApiResponse(200, user, 'User status updated successfully').send(res);
});

const updateProfile = asyncHandler(async (req, res) => {
  const user = await userService.updateOwnProfile(req.user.id, req.body);
  new ApiResponse(200, user, 'Profile updated successfully').send(res);
});

const changePassword = asyncHandler(async (req, res) => {
  await userService.changePassword(req.user.id, req.body.currentPassword, req.body.newPassword);
  new ApiResponse(200, null, 'Password changed successfully').send(res);
});

module.exports = { getAllUsers, getUser, toggleUserActive, updateProfile, changePassword };
