const router = require('express').Router();
const controller = require('../controllers/contact.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { requireAdmin } = require('../middleware/role.middleware');
const validate = require('../middleware/validate.middleware');
const { contactMessageRules } = require('../validators/contact.validator');

/**
 * @swagger
 * tags:
 *   name: Contact
 *   description: Public contact form and admin inbox
 */

/**
 * @swagger
 * /contact:
 *   post:
 *     summary: Submit a contact form message
 *     tags: [Contact]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, message]
 *             properties:
 *               name: { type: string }
 *               email: { type: string }
 *               subject: { type: string }
 *               message: { type: string }
 *     responses:
 *       201: { description: Message submitted }
 */
router.post('/', contactMessageRules, validate, controller.submitMessage);

/**
 * @swagger
 * /contact:
 *   get:
 *     summary: List contact messages (admin only)
 *     tags: [Contact]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Paginated list of messages }
 */
router.get('/', authenticate, requireAdmin, controller.getAllMessages);

/**
 * @swagger
 * /contact/{id}/read:
 *   patch:
 *     summary: Mark a message as read (admin only)
 *     tags: [Contact]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Message marked as read }
 */
router.patch('/:id/read', authenticate, requireAdmin, controller.markAsRead);

/**
 * @swagger
 * /contact/{id}:
 *   delete:
 *     summary: Delete a message (admin only)
 *     tags: [Contact]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Message deleted }
 */
router.delete('/:id', authenticate, requireAdmin, controller.deleteMessage);

module.exports = router;
