const { ContactMessage } = require('../models');
const ApiError = require('../utils/ApiError');

const submitMessage = async (payload) => {
  return ContactMessage.create(payload);
};

const listMessages = async ({ page = 1, limit = 20, isRead } = {}) => {
  const offset = (page - 1) * limit;
  const where = {};
  if (isRead !== undefined) where.isRead = isRead === 'true';

  const { rows, count } = await ContactMessage.findAndCountAll({
    where,
    order: [['createdAt', 'DESC']],
    limit,
    offset,
  });

  return { messages: rows, meta: { page, limit, total: count, totalPages: Math.max(Math.ceil(count / limit), 1) } };
};

const markAsRead = async (id) => {
  const message = await ContactMessage.findByPk(id);
  if (!message) throw ApiError.notFound('Message not found');
  message.isRead = true;
  await message.save();
  return message;
};

const deleteMessage = async (id) => {
  const message = await ContactMessage.findByPk(id);
  if (!message) throw ApiError.notFound('Message not found');
  await message.destroy();
};

module.exports = { submitMessage, listMessages, markAsRead, deleteMessage };
