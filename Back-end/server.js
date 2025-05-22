import express from "express";
import cors from 'cors';
import dbConnect from "./db.js";
import path from 'path'
import { fileURLToPath } from 'url'; 
import cookieParser from 'cookie-parser';

import quizRoutes from './routes/quiz.routes.js';
import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js';
import artifactRoutes from './Routes/artifact.routes.js';


import dotenv from 'dotenv';
dotenv.config();

//initialize app
const app = express();
const port = process.env.PORT || 4998;
app.use(cookieParser());

//enable json
app.use(express.json());

//setup for serving static files:
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//connecting to db:
dbConnect();

//enabling cors for frontend dev port:
app.use(cors({
    origin: ["http://localhost:5173"],
    credentials: true,
}));
app.options('*', cors());

app.get("/", (req, res) => {res.send("API is Live!")})


//routes:
//routes for creating, getting quizzes etc:
app.use("/api/v1/quiz", quizRoutes);
//routes for artifacts:
app.use("/api/v1/artifact", artifactRoutes);
//protected, login, signup etc:
app.use("/api/v1/auth", authRoutes);
// user management (currently promoting user authorization level), admin only:
app.use("/api/v1", userRoutes);

// publicly accessible uploads folder? hmmm
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


app.listen(port, () => { console.log(`Listening on Port: ${port}`) }); 