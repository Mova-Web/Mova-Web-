const router = require('express').Router();
const controller = require('../controllers/order.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { requireAdmin, requireUser } = require('../middleware/role.middleware');
const validate = require('../middleware/validate.middleware');
const { createOrderRules, updateOrderStatusRules } = require('../validators/order.validator');

/**
 * @swagger
 * tags:
 *   name: Orders
 *   description: Order creation and management
 */

/**
 * @swagger
 * /orders:
 *   post:
 *     summary: Create a new order (customer only)
 *     tags: [Orders]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [items, shippingFullName, shippingPhone, shippingAddress, shippingCity, shippingCountry]
 *             properties:
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     bookId: { type: integer }
 *                     quantity: { type: integer }
 *               shippingFullName: { type: string }
 *               shippingPhone: { type: string }
 *               shippingAddress: { type: string }
 *               shippingCity: { type: string }
 *               shippingCountry: { type: string }
 *     responses:
 *       201: { description: Order created, status "pending" }
 *       400: { description: Validation error or insufficient stock }
 */
router.post('/', authenticate, requireUser, createOrderRules, validate, controller.createOrder);

/**
 * @swagger
 * /orders/my:
 *   get:
 *     summary: Get the authenticated customer's own orders
 *     tags: [Orders]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Paginated list of the user's orders }
 */
router.get('/my', authenticate, requireUser, controller.getMyOrders);

/**
 * @swagger
 * /orders/my/{id}:
 *   get:
 *     summary: Get one of the authenticated customer's own orders by ID
 *     tags: [Orders]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Order details }
 *       403: { description: Order belongs to another user }
 */
router.get('/my/:id', authenticate, requireUser, controller.getMyOrderById);

/**
 * @swagger
 * /orders:
 *   get:
 *     summary: List all orders (admin only)
 *     tags: [Orders]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: query
 *         name: status
 *         schema: { type: string, enum: [pending, paid, preparing, shipped, delivered, cancelled] }
 *     responses:
 *       200: { description: Paginated list of all orders }
 */
router.get('/', authenticate, requireAdmin, controller.getAllOrders);

/**
 * @swagger
 * /orders/{id}:
 *   get:
 *     summary: Get any order by ID (admin only)
 *     tags: [Orders]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Order details }
 */
router.get('/:id', authenticate, requireAdmin, controller.getOrderById);

/**
 * @swagger
 * /orders/{id}/status:
 *   patch:
 *     summary: Update order status following the allowed workflow (admin only)
 *     tags: [Orders]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [status]
 *             properties:
 *               status: { type: string, enum: [pending, paid, preparing, shipped, delivered, cancelled] }
 *     responses:
 *       200: { description: Order status updated }
 *       400: { description: Invalid status transition }
 */
router.patch('/:id/status', authenticate, requireAdmin, updateOrderStatusRules, validate, controller.updateOrderStatus);

module.exports = router;
