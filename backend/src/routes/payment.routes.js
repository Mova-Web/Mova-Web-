const router = require('express').Router();
const controller = require('../controllers/payment.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { requireUser } = require('../middleware/role.middleware');

/**
 * @swagger
 * tags:
 *   name: Payments
 *   description: Stripe sandbox payment flow
 */

/**
 * @swagger
 * /payments/{orderId}/intent:
 *   post:
 *     summary: Create (or reuse) a Stripe PaymentIntent for an order
 *     tags: [Payments]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Returns a clientSecret for Stripe Elements }
 *       400: { description: Order is not awaiting payment }
 */
router.post('/:orderId/intent', authenticate, requireUser, controller.createPaymentIntent);

/**
 * @swagger
 * /payments/{orderId}/verify:
 *   get:
 *     summary: Re-check payment status directly against Stripe and sync the order
 *     tags: [Payments]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Current order and payment status }
 */
router.get('/:orderId/verify', authenticate, requireUser, controller.verifyPayment);

// NOTE: the webhook route itself is mounted separately in app.js with a raw
// body parser (Stripe requires the exact raw bytes to verify the signature).

module.exports = router;
