const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const paymentService = require('../services/payment.service');

const createPaymentIntent = asyncHandler(async (req, res) => {
  const result = await paymentService.createPaymentIntent(req.params.orderId, req.user.id);
  new ApiResponse(200, result, 'Payment intent created').send(res);
});

const verifyPayment = asyncHandler(async (req, res) => {
  const result = await paymentService.verifyPayment(req.params.orderId, req.user.id);
  new ApiResponse(200, result, 'Payment status verified').send(res);
});

/** Stripe webhook — no auth middleware; identity is proven by the signature itself. */
const webhook = asyncHandler(async (req, res) => {
  const signature = req.headers['stripe-signature'];
  await paymentService.handleWebhookEvent(req.body, signature);
  res.status(200).json({ received: true });
});

module.exports = { createPaymentIntent, verifyPayment, webhook };
