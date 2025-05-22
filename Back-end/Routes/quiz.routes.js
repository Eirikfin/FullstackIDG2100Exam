import express from "express"
import NewQuizValidator from "../Validators/newQuiz.validator.js"
import { uploadFile } from "../Middleware/fileUpload.js"
import { createQuiz } from "../Controllers/quiz.controllers.js"
import { authenticateToken } from "../middleware/auth.js"

const router = express.Router();


//creating a new Quiz:
router.post("/new", authenticateToken, uploadFile, NewQuizValidator, createQuiz);



export default router;