import dotenv from 'dotenv';
dotenv.config();
import express from "express";
import cors from 'cors';
import dbConnect from "./db.js";
import router from "./routes/routes.js";

//initialize app
const app = express();
const port = process.env.PORT || 4998;

//enable json
app.use(express.json());

dbConnect();

//enableing cors for frontend dev port:
app.use(cors({
    origin: ["http://localhost:5173"],
    credentials: true,
}));
app.options('*', cors());

app.use('/api', router)

app.get("/", (req, res) => { res.send("API is Live!") })

app.listen(port, () => { console.log(`Listening on Port: ${port}`) }); 