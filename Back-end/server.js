import express from "express";
import cors from 'cors';
import dbConnect from "./db.js";
import path from 'path'
import { fileURLToPath } from 'url';
import quizRoutes from './routes/quiz.routes.js';
import authRoutes from './routes/routes.js';
import { userRoutes, visitRoutes } from './routes/index.js';
import dotenv from 'dotenv';
import cookieParser from "cookie-parser";
dotenv.config();

//initialize app
const app = express();
const port = process.env.PORT || 4998;

//enable json and to handle cookies
app.use(express.json());
app.use(cookieParser());

//setup for serving static files:
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//connecting to db:
dbConnect();

//enableing cors for frontend dev port:
app.use(cors({
    origin: ["http://localhost:5173"],
    credentials: true,
}));

app.options('*', cors());
app.get("/", (req, res) => {res.send("API is Live!")})

//routes:
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/quiz", quizRoutes);
//protected, login, signup etc:
app.use("/api/v1", authRoutes);
app.use("/api/v1/visit", visitRoutes);

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ message: 'Internal Server Error' });
});
  
app.listen(port, () => { console.log(`Listening on Port: ${port}`) });