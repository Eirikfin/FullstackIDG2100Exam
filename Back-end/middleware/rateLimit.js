import rateLimit from 'express-rate-limit';

const rateLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 5,
    message: { message: "Too many login attempts, please try again later." }
});

export default rateLimiter;