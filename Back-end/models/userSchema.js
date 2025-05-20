import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { promisify } from 'util';

const hash = promisify(bcrypt.hash);

const userSchema = new mongoose.Schema({
    username: { type: String, unique: true, required: true },
    password: String,
    role: {
        type: String,
        enum: ['visitor', 'researcher', 'admin'],
        default: 'visitor'
    }
});

userSchema.pre('save', async function () {
    if (!this.isModified('password')) return;

    // Hashing and salting the password
    this.password = await hash(this.password, 10);
});

export default mongoose.model("User", userSchema);