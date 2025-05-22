import express from "express"
import NewQuizValidator from "../Validators/newQuiz.validator.js"
import newQuestionValidator from "../Validators/newQuestion.validator.js"
import { uploadFile } from "../Middleware/fileUpload.js"
import { addQuestion, createQuiz } from "../Controllers/quiz.controllers.js"
import { authenticateToken } from "../middleware/auth.js"


const router = express.Router();

// router.get('/', quizController.getQuizzes);

//creating a new Quiz:
router.post("/new", authenticateToken, uploadFile, NewQuizValidator, createQuiz);

//add Question
router.patch("/:id/question/new", authenticateToken, newQuestionValidator, addQuestion);
router.get('/count', quizController.countQuizzes); // check if admin before fetching... will add later tihi

export default router;