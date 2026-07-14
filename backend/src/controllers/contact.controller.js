const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const contactService = require('../services/contact.service');

const submitMessage = asyncHandler(async (req, res) => {
  const message = await contactService.submitMessage(req.body);
  new ApiResponse(201, message, 'Your message has been sent successfully').send(res);
});

const getAllMessages = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 20;
  const { messages, meta } = await contactService.listMessages({ page, limit, isRead: req.query.isRead });
  new ApiResponse(200, messages, 'Messages retrieved successfully', meta).send(res);
});

const markAsRead = asyncHandler(async (req, res) => {
  const message = await contactService.markAsRead(req.params.id);
  new ApiResponse(200, message, 'Message marked as read').send(res);
});

const deleteMessage = asyncHandler(async (req, res) => {
  await contactService.deleteMessage(req.params.id);
  new ApiResponse(200, null, 'Message deleted successfully').send(res);
});

module.exports = { submitMessage, getAllMessages, markAsRead, deleteMessage };
