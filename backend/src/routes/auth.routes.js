const router = require('express').Router();
const controller = require('../controllers/auth.controller');
const { authenticate } = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const { authLimiter } = require('../middleware/rateLimiter.middleware');
const { registerRules, loginRules, adminLoginRules } = require('../validators/auth.validator');

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Registration, login, and session management
 */

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new customer account
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [firstName, lastName, email, password]
 *             properties:
 *               firstName: { type: string, example: Jane }
 *               lastName: { type: string, example: Doe }
 *               email: { type: string, example: jane.doe@example.com }
 *               password: { type: string, example: Password123! }
 *               phone: { type: string, example: "+1 555 010 2020" }
 *     responses:
 *       201: { description: Account created }
 *       409: { description: Email already registered }
 */
router.post('/register', authLimiter, registerRules, validate, controller.register);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Log in as a customer
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string, example: jane.doe@example.com }
 *               password: { type: string, example: Password123! }
 *     responses:
 *       200: { description: Logged in, returns accessToken; refreshToken set as httpOnly cookie }
 *       401: { description: Invalid credentials }
 */
router.post('/login', authLimiter, loginRules, validate, controller.login);

/**
 * @swagger
 * /auth/admin/login:
 *   post:
 *     summary: Log in as an admin (CMS access)
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string, example: admin@bookstore.com }
 *               password: { type: string, example: ChangeMe123! }
 *     responses:
 *       200: { description: Logged in as admin }
 *       401: { description: Invalid credentials }
 */
router.post('/admin/login', authLimiter, adminLoginRules, validate, controller.adminLogin);

/**
 * @swagger
 * /auth/refresh:
 *   post:
 *     summary: Exchange a valid refresh token cookie for a new access token
 *     tags: [Auth]
 *     responses:
 *       200: { description: New access token issued }
 *       401: { description: Refresh token invalid or expired }
 */
router.post('/refresh', controller.refreshToken);

/**
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: Revoke the current refresh token and clear the session cookie
 *     tags: [Auth]
 *     responses:
 *       200: { description: Logged out }
 */
router.post('/logout', controller.logout);

/**
 * @swagger
 * /auth/me:
 *   get:
 *     summary: Get the currently authenticated user or admin
 *     tags: [Auth]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Current session data }
 *       401: { description: Not authenticated }
 */
router.get('/me', authenticate, controller.me);

module.exports = router;
