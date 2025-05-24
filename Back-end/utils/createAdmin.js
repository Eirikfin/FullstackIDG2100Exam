// **Important: Remember to either delete this file or add instructions to delete it directly after first run, it is for deploying the project only

import mongoose from "mongoose";
import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import dotenv from "dotenv";
dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

// remember that the password must be at least 8 characters long, 
// and contain at least one uppercase letter, one lowercase letter, one number, and one special character
const password = await bcrypt.hash("Localhost#22", 10);

await User.create({
  username: "administrator",
  password,
  role: "admin"
});

console.log("Admin user created!");
process.exit();