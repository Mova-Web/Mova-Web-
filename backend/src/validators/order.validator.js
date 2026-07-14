const { body, param } = require('express-validator');

const createOrderRules = [
  body('items').isArray({ min: 1 }).withMessage('Order must contain at least one item'),
  body('items.*.bookId').isInt({ min: 1 }).withMessage('Each item requires a valid bookId'),
  body('items.*.quantity').isInt({ min: 1 }).withMessage('Each item requires quantity >= 1'),
  body('shippingFullName').trim().notEmpty().withMessage('Shipping name is required'),
  body('shippingPhone').trim().notEmpty().withMessage('Shipping phone is required'),
  body('shippingAddress').trim().notEmpty().withMessage('Shipping address is required'),
  body('shippingCity').trim().notEmpty().withMessage('Shipping city is required'),
  body('shippingCountry').trim().notEmpty().withMessage('Shipping country is required'),
];

const updateOrderStatusRules = [
  param('id').isInt({ min: 1 }),
  body('status')
    .isIn(['pending', 'paid', 'preparing', 'shipped', 'delivered', 'cancelled'])
    .withMessage('Invalid order status'),
];

module.exports = { createOrderRules, updateOrderStatusRules };
