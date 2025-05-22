import express from "express"
import NewQuizValidator from "../Validators/newQuiz.validator.js"
import { uploadFile } from "../Middleware/fileUpload.js"
import { createQuiz, quizController } from "../Controllers/quiz.controllers.js"

const router = express.Router();

// router.get('/', quizController.getQuizzes);

//creating a new Quiz:
router.post("/new", uploadFile, NewQuizValidator, createQuiz);
router.get('/count', quizController.countQuizzes); // check if admin before fetching... will add later tihi

export default router;