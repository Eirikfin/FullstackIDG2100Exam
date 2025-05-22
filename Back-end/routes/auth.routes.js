import express from 'express';
import { signup, login, refresh, verifyEmail } from '../controllers/auth.controller.js';
import { signupValidator } from '../Validators/signup.validator.js';
import rateLimiter from '../middleware/rateLimit.js';

const router = express.Router();

router.post('/signup', rateLimiter, signupValidator, signup);
router.post('/login', rateLimiter, login);
router.post('/refresh', refresh);
router.get('/verify-email', verifyEmail);

export default router;