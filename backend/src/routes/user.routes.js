const router = require('express').Router();
const controller = require('../controllers/user.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { requireAdmin, requireUser } = require('../middleware/role.middleware');

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Customer profile and admin user management
 */

/**
 * @swagger
 * /users/profile:
 *   put:
 *     summary: Update the authenticated customer's own profile
 *     tags: [Users]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Profile updated }
 */
router.put('/profile', authenticate, requireUser, controller.updateProfile);

/**
 * @swagger
 * /users/change-password:
 *   put:
 *     summary: Change the authenticated customer's password
 *     tags: [Users]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [currentPassword, newPassword]
 *             properties:
 *               currentPassword: { type: string }
 *               newPassword: { type: string }
 *     responses:
 *       200: { description: Password changed }
 */
router.put('/change-password', authenticate, requireUser, controller.changePassword);

/**
 * @swagger
 * /users:
 *   get:
 *     summary: List all customers (admin only)
 *     tags: [Users]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Paginated list of customers }
 */
router.get('/', authenticate, requireAdmin, controller.getAllUsers);

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Get a customer by ID (admin only)
 *     tags: [Users]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Customer details }
 */
router.get('/:id', authenticate, requireAdmin, controller.getUser);

/**
 * @swagger
 * /users/{id}/toggle-active:
 *   patch:
 *     summary: Activate or deactivate a customer account (admin only)
 *     tags: [Users]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: User status toggled }
 */
router.patch('/:id/toggle-active', authenticate, requireAdmin, controller.toggleUserActive);

module.exports = router;
