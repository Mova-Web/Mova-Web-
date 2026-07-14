const router = require('express').Router();
const controller = require('../controllers/dashboard.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { requireAdmin } = require('../middleware/role.middleware');

/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Admin statistics
 */

/**
 * @swagger
 * /dashboard/stats:
 *   get:
 *     summary: Get total sales, orders, users, products, and low-stock alerts
 *     tags: [Dashboard]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Aggregated dashboard statistics }
 */
router.get('/stats', authenticate, requireAdmin, controller.getStats);

/**
 * @swagger
 * /dashboard/sales-trend:
 *   get:
 *     summary: Get daily sales totals for the last N days
 *     tags: [Dashboard]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: query
 *         name: days
 *         schema: { type: integer, default: 14 }
 *     responses:
 *       200: { description: Array of { date, total, orders } }
 */
router.get('/sales-trend', authenticate, requireAdmin, controller.getSalesTrend);

module.exports = router;
