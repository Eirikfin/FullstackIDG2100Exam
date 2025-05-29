import express from 'express';
import { signup, login, logout, refresh, verifyEmail, forgotPassword, resetPassword } from '../controllers/auth.controller.js';
import { signupValidator } from '../validators/signup.validator.js';
import rateLimiter from '../middleware/rateLimit.js';

const router = express.Router();
/**
 * @swagger
 * /api/v1/auth/signup:
 *   post:
 *     summary: User signup and create new account
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - email
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 description: Username 3-16 letters only
 *                 example: johndoe
 *               firstname:
 *                 type: string
 *                 example: John
 *               lastname:
 *                 type: string
 *                 example: Doe
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john@example.com
 *               password:
 *                 type: string
 *                 description: Must be at least 8 characters, include uppercase, lowercase, number, and special char
 *                 example: Password1!
 *     responses:
 *       201:
 *         description: User created and verification email sent
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: User created. Please check your email to verify your account.
 *       400:
 *         description: Bad request - validation or existing user errors
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Invalid username format
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Signup failed. Please try again later.
 */
router.post('/signup', rateLimiter, signupValidator, signup);
/**
 * @swagger
 * /api/v1/auth/login:
 *   post:
 *     summary: User login and receive access & refresh tokens
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: user@example.com
 *               password:
 *                 type: string
 *                 example: YourPassword123!
 *     responses:
 *       200:
 *         description: Successful login, returns access token and sets refresh token cookie
 *         headers:
 *           Set-Cookie:
 *             description: Refresh token cookie (httpOnly, secure in prod)
 *             schema:
 *               type: string
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 accessToken:
 *                   type: string
 *                   description: JWT access token
 *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *       401:
 *         description: Invalid credentials
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Invalid credentials
 *       403:
 *         description: Account banned or email not verified
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Your account has been banned. Please contact support for more information.
 */
router.post('/login', rateLimiter, login);
/**
 * @swagger
 * /api/v1/auth/logout:
 *   delete:
 *     summary: Logout user by clearing the refresh token cookie
 *     tags:
 *       - Auth
 *     responses:
 *       204:
 *         description: Successfully logged out, no content returned
 *         headers:
 *           Set-Cookie:
 *             description: Clears the refreshToken cookie
 *             schema:
 *               type: string
 */
router.delete('/logout', logout);
/**
 * @swagger
 * /api/v1/auth/refresh:
 *   post:
 *     summary: Refresh access token using refresh token cookie
 *     tags:
 *       - Auth
 *     responses:
 *       200:
 *         description: Returns new access token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 accessToken:
 *                   type: string
 *                   description: New JWT access token
 *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *       401:
 *         description: No refresh token provided or user not found
 *       403:
 *         description: Invalid or expired refresh token
 */
router.post('/refresh', refresh);
/**
 * @swagger
 * /api/v1/auth/verify-email:
 *   get:
 *     summary: Verify user email using a token
 *     tags:
 *       - Auth
 *     parameters:
 *       - in: query
 *         name: token
 *         schema:
 *           type: string
 *         required: true
 *         description: Verification token sent via email
 *     responses:
 *       200:
 *         description: Email verified successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Email verified! You can now log in.
 *       400:
 *         description: Invalid or expired verification token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Invalid or expired verification token.
 */
router.get('/verify-email', verifyEmail);
/**
 * @swagger
 * /api/v1/auth/forgot-password:
 *   post:
 *     summary: Request password reset instructions via email
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: user@example.com
 *     responses:
 *       200:
 *         description: Password reset instructions sent (if email registered)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: If you registered with this email, you will receive the password reset instructions. Remember to check your spam folder.
 */
router.post('/forgot-password', rateLimiter, forgotPassword);
/**
 * @swagger
 * /api/v1/auth/reset-password:
 *   post:
 *     summary: Reset user password using a valid reset token
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - token
 *               - password
 *             properties:
 *               token:
 *                 type: string
 *                 description: Password reset token sent via email
 *                 example: "abcdef1234567890"
 *               password:
 *                 type: string
 *                 description: New password (should meet password policy)
 *                 example: "NewP@ssw0rd!"
 *     responses:
 *       200:
 *         description: Password reset successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Password reset successful! You can now log in with your new password.
 *       400:
 *         description: Invalid or expired password reset token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Invalid or expired password reset token.
 */
router.post('/reset-password', rateLimiter, resetPassword);

export default router;