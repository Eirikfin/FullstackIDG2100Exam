import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import User from '../models/userSchema.js';
import dotenv from 'dotenv';
dotenv.config();

const { ACCESS_TOKEN_SECRET, REFRESH_TOKEN_SECRET } = process.env;

export async function signup(req, res) {
    const { username, password } = req.body;
    const usernameRegex = /^[a-zA-Z]{3,16}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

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
}

export async function login(req, res) {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user)
        return res.status(401).json({ message: "Invalid credentials" });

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
}

export function refresh(req, res) {
    const token = req.cookies.refreshToken;
    if (!token)
        return res.sendStatus(401);

    jwt.verify(token, REFRESH_TOKEN_SECRET, (err, payload) => {
        if (err)
            return res.sendStatus(403);

        const newAccessToken = jwt.sign(
            { userId: payload.userId, role: payload.role },
            ACCESS_TOKEN_SECRET,
            { expiresIn: '15m' }
        );
        res.json({ accessToken: newAccessToken });
    });
}