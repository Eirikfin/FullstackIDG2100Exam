import express from 'express';
import { signup, login, logout, refresh, verifyEmail, forgotPassword, resetPassword } from '../controllers/auth.controller.js';
import { signupValidator } from '../validators/signup.validator.js';
import rateLimiter from '../middleware/rateLimit.js';

const router = express.Router();

router.post('/signup', rateLimiter, signupValidator, signup);
router.post('/login', rateLimiter, login);
router.delete('/logout', logout);
router.post('/refresh', refresh);
router.get('/verify-email', verifyEmail);
router.post('/forgot-password', rateLimiter, forgotPassword);
router.post('/reset-password', rateLimiter, resetPassword);

export default router;