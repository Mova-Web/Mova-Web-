const router = require('express').Router();
const controller = require('../controllers/category.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { requireAdmin } = require('../middleware/role.middleware');
const validate = require('../middleware/validate.middleware');
const { categoryRules } = require('../validators/category.validator');

/**
 * @swagger
 * tags:
 *   name: Categories
 *   description: Book category management
 */

/**
 * @swagger
 * /categories:
 *   get:
 *     summary: List all categories with book counts
 *     tags: [Categories]
 *     responses:
 *       200: { description: List of categories }
 */
router.get('/', controller.getAllCategories);

/**
 * @swagger
 * /categories:
 *   post:
 *     summary: Create a category (admin only)
 *     tags: [Categories]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name: { type: string, example: Fantasy }
 *               description: { type: string }
 *     responses:
 *       201: { description: Category created }
 */
router.post('/', authenticate, requireAdmin, categoryRules, validate, controller.createCategory);

/**
 * @swagger
 * /categories/{id}:
 *   put:
 *     summary: Update a category (admin only)
 *     tags: [Categories]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Category updated }
 */
router.put('/:id', authenticate, requireAdmin, categoryRules, validate, controller.updateCategory);

/**
 * @swagger
 * /categories/{id}:
 *   delete:
 *     summary: Delete a category (admin only, must have no books assigned)
 *     tags: [Categories]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Category deleted }
 *       400: { description: Category still has books assigned }
 */
router.delete('/:id', authenticate, requireAdmin, controller.deleteCategory);

module.exports = router;
