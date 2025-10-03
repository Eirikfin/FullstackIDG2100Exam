import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { promisify } from 'util';

const hash = promisify(bcrypt.hash);

const userSchema = new mongoose.Schema({
    username: { type: String, unique: true, required: true },
    firstname: { type: String, required: true },
    lastname: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: String,
    role: {
        type: String,
        enum: ['visitor', 'researcher', 'admin'],
        default: 'visitor'
    },
    title: { type: String },
    profilePicFilename: { type: String, default: "/uploads/temp_profile.jpg" },
    description: { type: String },
    researcherID: {
        type: String,
        unique: true,
        sparse: true
    },
    isVerified: { type: Boolean, default: false },
    isBanned: { type: Boolean, default: false },
    verificationToken: { type: String },
    resetPasswordToken: { type: String },
    resetPasswordExpires: { type: Date }
});

userSchema.pre('save', async function () {
    if (!this.isModified('password')) return;

    // Hashing and salting the password, 10 salt rounds, we could time it to find the optimal amount, but 10 should be fine
    this.password = await hash(this.password, 10);
});

export default mongoose.model("User", userSchema);