// Saved for reference 

/* import express from 'express';
import { authorizeRoles } from '../middleware/auth.js';
import jwt from 'jsonwebtoken';
import cookieParser from 'cookie-parser';
import User from "../models/userSchema.js";
import bcrypt from "bcrypt";
import dotenv from 'dotenv';
dotenv.config();

const router = express.Router();
router.use(cookieParser());

const { ACCESS_TOKEN_SECRET, REFRESH_TOKEN_SECRET } = process.env;
if (!ACCESS_TOKEN_SECRET || !REFRESH_TOKEN_SECRET) {
    throw new Error('Missing ACCESS_TOKEN_SECRET or REFRESH_TOKEN_SECRET in env');
}

const usernameRegex = /^[a-zA-Z]{3,16}$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

router.post('/signup', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password)
        return res.status(400).json({ message: "Missing fields" });

    if (!usernameRegex.test(username)) {
        return res.status(400).json({ message: "Invalid username format" });
    }
    if (!passwordRegex.test(password)) {
        return res.status(400).json({ message: "Password must be at least 8 characters, include uppercase, lowercase, a number, and a special character" });
    }

    try {
        const user = new User({ username, password });
        await user.save();
        res.status(201).json({ message: "User created" });
    } catch (err) {
        res.status(400).json({ message: "User already exists" });
    }
});


router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user)
        return res.status(401).json({ message: "Invalid credentials" });

    // *Update check the await here, compare is async, so it shouldn't be a problem? but it is flagged by ts eslint?
    const valid = await bcrypt.compare(password, user.password);
    if (!valid)
        return res.status(401).json({ message: "Invalid credentials" });

    const accessToken = jwt.sign(
        { userId: user._id, role: user.role },
        ACCESS_TOKEN_SECRET,
        { expiresIn: '15m' }
    );
    const refreshToken = jwt.sign(
        { userId: user._id, role: user.role },
        REFRESH_TOKEN_SECRET,
        { expiresIn: '7d' }
    );

    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: 'Strict',
        maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.json({ accessToken });
});

router.post('/refresh', (req, res) => {
    const token = req.cookies.refreshToken;
    if (!token)
        return res.sendStatus(401);

    jwt.verify(token, REFRESH_TOKEN_SECRET, (err, payload) => {
        if (err)
            return res.sendStatus(403);

        const newAccessToken = jwt.sign(
            { userId: (payload).userId, role: (payload).role },
            ACCESS_TOKEN_SECRET,
            { expiresIn: '15m' }
        );
        res.json({ accessToken: newAccessToken });
    });
});

function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader?.split(' ')[1];
    if (!token)
        return res.sendStatus(401);

    jwt.verify(token, ACCESS_TOKEN_SECRET, (err, payload) => {
        if (err)
            return res.sendStatus(403);
        req.user = payload;
        next();
    });
}

router.get('/protected', authenticateToken, (req, res) => {
    res.json({ message: `Hello ${req.user.userId}, you are a ${req.user.role}` });
});

router.post(
    '/study',
    authenticateToken,
    authorizeRoles('researcher', 'admin'),
    (req, res) => {
        res.json({ message: `Study route accessed by ${req.user.userId} (${req.user.role})` });
    }
);

router.patch('/users/:id/promote', authenticateToken, authorizeRoles('admin'), async (req, res) => {
    const { role, researcherID } = req.body;
    if (role !== 'researcher' && role !== 'admin') {
        return res.status(400).json({ message: "Invalid role" });
    }
    const user = await User.findByIdAndUpdate(
        req.params.id,
        { role, researcherID: role === 'researcher' ? researcherID : undefined },
        { new: true }
    );
    res.json(user);
});

export default router; */