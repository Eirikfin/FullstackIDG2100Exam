import express from "express";
import cors from 'cors';
import dbConnect from "./db.js";
import path from 'path'
import { fileURLToPath } from 'url'; 

import quizRoutes from './Routes/quiz.routes.js';
import authRoutes from './Routes/routes.js';


import dotenv from 'dotenv';
dotenv.config();

//initialize app
const app = express();
const port = process.env.PORT || 4998;

//enable json
app.use(express.json());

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
app.use("/api/v1/quiz", quizRoutes);
//protected, login, signup etc:
app.use("/api/v1", authRoutes);


app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


app.listen(port, () => { console.log(`Listening on Port: ${port}`) }); 