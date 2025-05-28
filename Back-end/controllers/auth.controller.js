import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import User from '../models/user.model.js';
import crypto from 'crypto';
import { sendVerificationEmail, sendResetPasswordEmail } from '../services/mailService.js';
import dotenv from 'dotenv';
dotenv.config();

const { ACCESS_TOKEN_SECRET, REFRESH_TOKEN_SECRET } = process.env;

export async function signup(req, res) {
    const { username, firstname, lastname, email, password } = req.body;
    const usernameRegex = /^[a-zA-Z]{3,16}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const existingUser = await User.findOne({ email });
    const existingUsername = await User.findOne({ username });

    if (!username || !email || !password)
        return res.status(400).json({ message: "Check missing fields" });

    if (!usernameRegex.test(username)) {
        return res.status(400).json({ message: "Invalid username format" });
    }

    if (!emailRegex.test(email)) {
        return res.status(400).json({ message: "Invalid email format" });
    }

    if (existingUser) {
        return res.status(400).json({ message: "Email already in use" });
    }

    if (existingUsername) {
        return res.status(400).json({ message: "Username already in use" });
    }

    if (!passwordRegex.test(password)) {
        return res.status(400).json({ message: "Password must be at least 8 characters, include uppercase, lowercase, a number, and a special character" });
    }

    const verificationToken = crypto.randomBytes(32).toString('hex');
    try {
        const user = new User({
            username,
            firstname,
            lastname,
            email,
            password,
            verificationToken,
            isVerified: false,
            isBanned: false
        });
        await user.save();
        await sendVerificationEmail(email, verificationToken);
        res.status(201).json({ message: "User created. Please check your email to verify your account." });
    } catch (err) {
        console.error("Signup error:", err);
        if (err.code === 11000) {
            // Purposely vague in order to not reveal if the email is already registered, but this might be too costly when it comes to user clarity?
            return res.status(400).json({ message: "A user with these details already exists" });
        }
        res.status(500).json({ message: "Signup failed. Please try again later." });
    }
}

export async function login(req, res) {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user)
        return res.status(401).json({ message: "Invalid credentials" });

    if (user.isBanned) {
        return res.status(403).json({ message: "Your account has been banned. Please contact support for more information." });
    }

    if (!user.isVerified) {
        return res.status(403).json({ message: "Please verify your email before logging in." });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ message: "Invalid credentials" });

    const accessToken = jwt.sign(
        { userId: user._id, username: user.username, firstname: user.firstname, lastname: user.lastname, role: user.role },
        ACCESS_TOKEN_SECRET,
        { expiresIn: '15m' }
    );
    const refreshToken = jwt.sign(
        { userId: user._id, username: user.username, firstname: user.firstname, lastname: user.lastname, role: user.role },
        REFRESH_TOKEN_SECRET,
        { expiresIn: '7d' }
    );

    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
/*         sameSite: 'Strict', */
        maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({ accessToken });
}

// remove token on logout
export function logout(_, res) {
    res.clearCookie('refreshToken', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
/*         sameSite: 'Strict', */
    });

    return res.sendStatus(204);
}

export function refresh(req, res) {
    const token = req.cookies.refreshToken;
    if (!token)
        return res.sendStatus(401);

    jwt.verify(token, REFRESH_TOKEN_SECRET, async (err, payload) => {
        if (err)
            return res.sendStatus(403);

        const user = await User.findById(payload.userId);
        if (!user) return res.sendStatus(401);

        const newAccessToken = jwt.sign(
            {
                userId: user._id,
                username: user.username,
                firstname: user.firstname,
                lastname: user.lastname,
                role: user.role
            },
            ACCESS_TOKEN_SECRET,
            { expiresIn: '15m' }
        );
        res.json({ accessToken: newAccessToken });
    });
}

export async function verifyEmail(req, res) {
    const { token } = req.query;
    const user = await User.findOne({ verificationToken: token });
    if (!user) {
        return res.status(400).json({ message: "Invalid or expired verification token." });
    }

    user.isVerified = true;
    user.verificationToken = undefined;
    await user.save();
    res.json({ message: "Email verified! You can now log in." });
}

export async function forgotPassword(req, res) {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
        return res.json({ message: "If you registered with this email, you will receive the password reset instructions. Remember to check your spam folder." })
    }
    const token = crypto.randomBytes(32).toString('hex');
    user.resetPasswordToken = token;
    user.resetPasswordExpires = Date.now() + 3600000;
    await user.save();
    await sendResetPasswordEmail(user.email, token);
    res.json({ message: "If you registered with this email, you will receive the password reset instructions. Remember to check your spam folder." });
}

export async function resetPassword(req, res) {
    const { token, password } = req.body;
    const user = await User.findOne({
        resetPasswordToken: token,
        resetPasswordExpires: { $gt: Date.now() }
    });
    if (!user) {
        return res.status(400).json({ message: "Invalid or expired password reset token." });
    }
    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();
    res.json({ message: "Password reset successful! You can now log in with your new password." });
}
