const router = require('express').Router();
const controller = require('../controllers/book.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { requireAdmin } = require('../middleware/role.middleware');
const validate = require('../middleware/validate.middleware');
const { upload } = require('../middleware/upload.middleware');
const { createBookRules, updateBookRules, listBooksRules } = require('../validators/book.validator');

/**
 * @swagger
 * tags:
 *   name: Books
 *   description: Browse and manage the book catalog
 */

/**
 * @swagger
 * /books:
 *   get:
 *     summary: List books with search, filters, sorting, and pagination
 *     tags: [Books]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *         description: Matches title or author
 *       - in: query
 *         name: categoryId
 *         schema: { type: integer }
 *       - in: query
 *         name: minPrice
 *         schema: { type: number }
 *       - in: query
 *         name: maxPrice
 *         schema: { type: number }
 *       - in: query
 *         name: sort
 *         schema: { type: string, enum: [newest, price_asc, price_desc, title_asc, title_desc] }
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 12 }
 *     responses:
 *       200: { description: Paginated list of books }
 */
router.get('/', listBooksRules, validate, controller.getAllBooks);

/**
 * @swagger
 * /books/{idOrSlug}:
 *   get:
 *     summary: Get a single book by ID or slug
 *     tags: [Books]
 *     parameters:
 *       - in: path
 *         name: idOrSlug
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Book details }
 *       404: { description: Book not found }
 */
router.get('/:idOrSlug', controller.getBook);

/**
 * @swagger
 * /books:
 *   post:
 *     summary: Create a new book (admin only)
 *     tags: [Books]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [title, author, price, categoryId, stockQuantity]
 *             properties:
 *               title: { type: string }
 *               author: { type: string }
 *               description: { type: string }
 *               price: { type: number }
 *               discountPrice: { type: number }
 *               categoryId: { type: integer }
 *               stockQuantity: { type: integer }
 *               isbn: { type: string }
 *               image: { type: string, format: binary }
 *     responses:
 *       201: { description: Book created }
 *       403: { description: Admin access required }
 */
router.post('/', authenticate, requireAdmin, upload.single('image'), createBookRules, validate, controller.createBook);

/**
 * @swagger
 * /books/{id}:
 *   put:
 *     summary: Update a book (admin only)
 *     tags: [Books]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Book updated }
 *       404: { description: Book not found }
 */
router.put('/:id', authenticate, requireAdmin, upload.single('image'), updateBookRules, validate, controller.updateBook);

/**
 * @swagger
 * /books/{id}:
 *   delete:
 *     summary: Delete a book (admin only)
 *     tags: [Books]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Book deleted }
 *       404: { description: Book not found }
 */
router.delete('/:id', authenticate, requireAdmin, controller.deleteBook);

/**
 * @swagger
 * /books/{id}/stock:
 *   patch:
 *     summary: Adjust stock quantity by a positive or negative delta (admin only)
 *     tags: [Books]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [delta]
 *             properties:
 *               delta: { type: integer, example: -1 }
 *     responses:
 *       200: { description: Stock updated }
 */
router.patch('/:id/stock', authenticate, requireAdmin, controller.adjustStock);

module.exports = router;
