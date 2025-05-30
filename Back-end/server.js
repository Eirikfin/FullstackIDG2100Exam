import express from "express";
import path from 'path'
import { fileURLToPath } from 'url';
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from "cookie-parser";
import swaggerUi from 'swagger-ui-express';
import swaggerJSDoc from "swagger-jsdoc";
import dbConnect from "./utils/db.js";
import requestLogger from "./middleware/requestLogger.js";
import { authRoutes, userRoutes, quizRoutes, artifactRoutes, visitRoutes, requestLogRoutes, sessionRoutes, researcherRoutes } from './routes/index.js';
import uploadsRoutes from './routes/uploads.routes.js';

//initialize app
const app = express();
const port = process.env.PORT || 4998;
app.use(cookieParser());

//enable json and to handle cookies
app.use(express.json());
app.use(cookieParser());

//setup for serving static files:
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//connecting to db:
dbConnect();

//enabling cors for frontend dev port:
app.use(cors({
    origin: ['http://localhost:5173'],
    credentials: true,
    allowedHeaders: ['Authorization', 'Content-Type']
}));

app.options('*', cors());


//swagger config:
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Fullstack Exam',
            version: '1.0.0',
            description: 'Documentation of routes for our quiz API for fullstack exam',
        },
    },
    apis: ['./routes/*.js']
}

const swaggerSpec = swaggerJSDoc(swaggerOptions);


app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));


app.get("/", (req, res) => {res.send("API is Live!")});

// log every API request
app.use(requestLogger);

//routes:
app.use("/api/v1/user", userRoutes);
// routes for quizzes
app.use("/api/v1/quizzes", quizRoutes);
// routes for participant sessions:
app.use("/api/v1/session", sessionRoutes)
//routes for artifacts:
app.use("/api/v1/artifact", artifactRoutes);

//protected, login, signup etc:
app.use("/api/v1/auth", authRoutes);

app.use("/api/v1/visit", visitRoutes);
app.use("/api/v1/request-log", requestLogRoutes);

app.use('/api/v1/researchers', researcherRoutes);

// publicly accessible uploads folder? hmmm
/* app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); */
app.use('/api/v1/uploads', uploadsRoutes);

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ message: 'Internal Server Error', error: err.message });
});

app.listen(port, () => { console.log(`Listening on Port: ${port}`) });