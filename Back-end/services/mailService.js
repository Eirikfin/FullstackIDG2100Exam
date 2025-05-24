import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

export async function sendVerificationEmail(to, token) {
    const verificationUrl = `http://localhost:5173/verify-email?token=${token}`;
    await transporter.sendMail({
        from: `"Perceptix" <${process.env.EMAIL_USER}>`,
        to,
        subject: 'Verify your email address',
        html: `
            <h2>Welcome to Perceptix!</h2>
            <p>Please verify your email by clicking the link below:</p>
            <a href="${verificationUrl}">${verificationUrl}</a>
            <p>If you did not sign up, you can safely discard this email</p>
        `
    });
}