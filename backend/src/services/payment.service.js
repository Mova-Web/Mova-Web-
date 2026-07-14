const Stripe = require('stripe');
const env = require('../config/env');
const { Order, Payment } = require('../models');
const ApiError = require('../utils/ApiError');
const logger = require('../utils/logger');

// Sandbox/test-mode Stripe client. To go live, only STRIPE_SECRET_KEY and
// STRIPE_WEBHOOK_SECRET in .env need to change to live keys — no code changes.
const stripe = new Stripe(env.stripe.secretKey || 'sk_test_placeholder', { apiVersion: '2024-04-10' });

/**
 * Creates (or reuses) a Stripe PaymentIntent for an order and stores/updates
 * the local Payment record. Returns the client secret used by the frontend
 * (Stripe Elements / Payment Element) to confirm the payment.
 */
const createPaymentIntent = async (orderId, userId) => {
  const order = await Order.findByPk(orderId, { include: [{ model: Payment, as: 'payment' }] });
  if (!order) throw ApiError.notFound('Order not found');
  if (order.userId !== userId) throw ApiError.forbidden('You do not have access to this order');
  if (order.status !== 'pending') throw ApiError.badRequest('This order is not awaiting payment');

  const amountInCents = Math.round(parseFloat(order.totalAmount) * 100);

  let payment = order.payment;

  if (payment && payment.providerPaymentId && payment.status === 'initiated') {
    // Reuse existing PaymentIntent so retries don't create duplicates.
    const intent = await stripe.paymentIntents.retrieve(payment.providerPaymentId);
    return { clientSecret: intent.client_secret, paymentId: payment.id };
  }

  const intent = await stripe.paymentIntents.create({
    amount: amountInCents,
    currency: env.stripe.currency,
    metadata: { orderId: String(order.id), orderNumber: order.orderNumber },
    automatic_payment_methods: { enabled: true },
  });

  if (payment) {
    payment.providerPaymentId = intent.id;
    payment.clientSecret = intent.client_secret;
    payment.amount = order.totalAmount;
    payment.status = 'initiated';
    await payment.save();
  } else {
    payment = await Payment.create({
      orderId: order.id,
      provider: 'stripe',
      providerPaymentId: intent.id,
      clientSecret: intent.client_secret,
      amount: order.totalAmount,
      currency: env.stripe.currency,
      status: 'initiated',
    });
  }

  return { clientSecret: intent.client_secret, paymentId: payment.id };
};

/** Pulls the latest status directly from Stripe and syncs local records (used for client-side confirmation flow). */
const verifyPayment = async (orderId, userId) => {
  const order = await Order.findByPk(orderId, { include: [{ model: Payment, as: 'payment' }] });
  if (!order) throw ApiError.notFound('Order not found');
  if (order.userId !== userId) throw ApiError.forbidden('You do not have access to this order');
  if (!order.payment) throw ApiError.badRequest('No payment has been initiated for this order');

  const intent = await stripe.paymentIntents.retrieve(order.payment.providerPaymentId);
  await syncPaymentFromIntent(intent);

  return getOrderPaymentStatus(orderId);
};

const getOrderPaymentStatus = async (orderId) => {
  const order = await Order.findByPk(orderId, { include: [{ model: Payment, as: 'payment' }] });
  return { orderStatus: order.status, payment: order.payment };
};

/** Applies a Stripe PaymentIntent's status to our Payment + Order records. Idempotent. */
const syncPaymentFromIntent = async (intent) => {
  const payment = await Payment.findOne({ where: { providerPaymentId: intent.id } });
  if (!payment) {
    logger.warn(`Received Stripe event for unknown PaymentIntent: ${intent.id}`);
    return;
  }

  payment.rawResponse = intent;

  if (intent.status === 'succeeded' && payment.status !== 'succeeded') {
    payment.status = 'succeeded';
    payment.paidAt = new Date();
    await payment.save();

    const order = await Order.findByPk(payment.orderId);
    if (order && order.status === 'pending') {
      order.status = 'paid';
      await order.save();
    }
  } else if (['requires_payment_method', 'canceled'].includes(intent.status)) {
    payment.status = 'failed';
    await payment.save();
  } else {
    await payment.save();
  }
};

/** Verifies the Stripe webhook signature and dispatches the event. */
const handleWebhookEvent = (rawBody, signature) => {
  let event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, env.stripe.webhookSecret);
  } catch (err) {
    throw ApiError.badRequest(`Webhook signature verification failed: ${err.message}`);
  }

  switch (event.type) {
    case 'payment_intent.succeeded':
    case 'payment_intent.payment_failed':
    case 'payment_intent.canceled':
      return syncPaymentFromIntent(event.data.object);
    default:
      logger.debug(`Unhandled Stripe event type: ${event.type}`);
      return Promise.resolve();
  }
};

module.exports = { createPaymentIntent, verifyPayment, handleWebhookEvent, getOrderPaymentStatus };
