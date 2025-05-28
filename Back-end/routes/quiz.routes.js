import express from "express"
import NewQuizValidator from "../validators/newQuiz.validator.js"
import newQuestionValidator from "../validators/newQuestion.validator.js"
import { uploadFile } from "../middleware/fileUpload.js"
import { addQuestion, createQuiz, getQuiz, quizController } from "../controllers/quiz.controllers.js"
import { authenticateToken } from "../middleware/auth.js"
import { getQuizzes, listQuizzes } from "../controllers/quiz.controllers.js"



const router = express.Router();

// router.get('/', quizController.getQuizzes);

//creating a new Quiz:
router.post("/new", authenticateToken, uploadFile, NewQuizValidator, createQuiz);

//add Question
router.patch("/:id/question/new", authenticateToken, newQuestionValidator, addQuestion);
router.get('/count', quizController.countQuizzes); // check if admin before fetching... will add later tihi
//get a quiz on id:
router.get("/:id", getQuiz);

router.get("/", getQuizzes, listQuizzes);

export default router;