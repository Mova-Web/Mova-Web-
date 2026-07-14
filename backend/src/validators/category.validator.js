const { body } = require('express-validator');

const categoryRules = [
  body('name').trim().notEmpty().withMessage('Category name is required').isLength({ max: 100 }),
  body('description').optional().trim().isLength({ max: 500 }),
];

module.exports = { categoryRules };
