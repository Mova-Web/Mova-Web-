const bcrypt = require('bcryptjs');
const { User } = require('../models');
const ApiError = require('../utils/ApiError');
const env = require('../config/env');

const listUsers = async ({ page = 1, limit = 20, search } = {}) => {
  const offset = (page - 1) * limit;
  const { Op } = require('sequelize');
  const where = {};
  if (search) {
    where[Op.or] = [
      { firstName: { [Op.like]: `%${search}%` } },
      { lastName: { [Op.like]: `%${search}%` } },
      { email: { [Op.like]: `%${search}%` } },
    ];
  }

  const { rows, count } = await User.findAndCountAll({
    where,
    order: [['createdAt', 'DESC']],
    limit,
    offset,
  });

  return { users: rows, meta: { page, limit, total: count, totalPages: Math.max(Math.ceil(count / limit), 1) } };
};

const getUserById = async (id) => {
  const user = await User.findByPk(id);
  if (!user) throw ApiError.notFound('User not found');
  return user;
};

const toggleUserActive = async (id) => {
  const user = await User.findByPk(id);
  if (!user) throw ApiError.notFound('User not found');
  user.isActive = !user.isActive;
  await user.save();
  return user;
};

const updateOwnProfile = async (id, payload) => {
  const user = await User.findByPk(id);
  if (!user) throw ApiError.notFound('User not found');

  const allowed = ['firstName', 'lastName', 'phone', 'address', 'city', 'country'];
  for (const key of allowed) {
    if (payload[key] !== undefined) user[key] = payload[key];
  }
  await user.save();
  return user;
};

const changePassword = async (id, currentPassword, newPassword) => {
  const user = await User.scope('withPassword').findByPk(id);
  if (!user) throw ApiError.notFound('User not found');

  const match = await bcrypt.compare(currentPassword, user.password);
  if (!match) throw ApiError.badRequest('Current password is incorrect');

  user.password = await bcrypt.hash(newPassword, env.bcryptSaltRounds);
  await user.save();
};

module.exports = { listUsers, getUserById, toggleUserActive, updateOwnProfile, changePassword };
