const { body, query } = require('express-validator');

const createBookRules = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 255 }),
  body('author').trim().notEmpty().withMessage('Author is required').isLength({ max: 150 }),
  body('description').optional().trim().isLength({ max: 5000 }),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('discountPrice').optional({ nullable: true }).isFloat({ min: 0 }),
  body('categoryId').isInt({ min: 1 }).withMessage('A valid categoryId is required'),
  body('stockQuantity').isInt({ min: 0 }).withMessage('Stock quantity must be 0 or greater'),
  body('isbn').optional().trim().isLength({ max: 20 }),
  body('language').optional().trim().isLength({ max: 50 }),
  body('pages').optional().isInt({ min: 1 }),
  body('publishedYear').optional().isInt(),
];

const updateBookRules = [
  body('title').optional().trim().notEmpty().isLength({ max: 255 }),
  body('author').optional().trim().notEmpty().isLength({ max: 150 }),
  body('description').optional().trim().isLength({ max: 5000 }),
  body('price').optional().isFloat({ min: 0 }),
  body('discountPrice').optional({ nullable: true }).isFloat({ min: 0 }),
  body('categoryId').optional().isInt({ min: 1 }),
  body('stockQuantity').optional().isInt({ min: 0 }),
];

const listBooksRules = [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('minPrice').optional().isFloat({ min: 0 }),
  query('maxPrice').optional().isFloat({ min: 0 }),
  query('categoryId').optional().isInt({ min: 1 }),
  query('sort').optional().isIn(['newest', 'price_asc', 'price_desc', 'title_asc', 'title_desc']),
];

module.exports = { createBookRules, updateBookRules, listBooksRules };
