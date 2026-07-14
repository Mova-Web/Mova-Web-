const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const orderService = require('../services/order.service');

const createOrder = asyncHandler(async (req, res) => {
  const order = await orderService.createOrder(req.user.id, req.body);
  new ApiResponse(201, order, 'Order created successfully').send(res);
});

const getMyOrders = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const { orders, meta } = await orderService.getUserOrders(req.user.id, { page, limit });
  new ApiResponse(200, orders, 'Orders retrieved successfully', meta).send(res);
});

const getMyOrderById = asyncHandler(async (req, res) => {
  const order = await orderService.getOrderForUser(req.params.id, req.user.id);
  new ApiResponse(200, order, 'Order retrieved successfully').send(res);
});

const getAllOrders = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 20;
  const { orders, meta } = await orderService.listAllOrders({ page, limit, status: req.query.status });
  new ApiResponse(200, orders, 'Orders retrieved successfully', meta).send(res);
});

const getOrderById = asyncHandler(async (req, res) => {
  const order = await orderService.getOrderById(req.params.id);
  new ApiResponse(200, order, 'Order retrieved successfully').send(res);
});

const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await orderService.updateOrderStatus(req.params.id, req.body.status);
  new ApiResponse(200, order, 'Order status updated successfully').send(res);
});

module.exports = { createOrder, getMyOrders, getMyOrderById, getAllOrders, getOrderById, updateOrderStatus };
