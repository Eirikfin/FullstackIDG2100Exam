import express from "express"
import NewQuizValidator from "../validators/newQuiz.validator.js"
import newQuestionValidator from "../validators/newQuestion.validator.js"
import { uploadFile } from "../middleware/fileUpload.js"
import { addQuestion, createQuiz, quizController } from "../controllers/quiz.controllers.js"
import { authenticateToken, authorizeRoles, optionalAuthenticateToken, optionalAuthorizeRoles } from "../middleware/auth.js"
import { getQuizzes } from "../controllers/quiz.controllers.js"

const router = express.Router();

// router.get('/', quizController.getQuizzes);

//creating a new Quiz:
router.post("/new", authenticateToken, uploadFile, NewQuizValidator, createQuiz);

//get a quiz on id:
router.get("/:id", optionalAuthenticateToken, optionalAuthorizeRoles('researcher'), quizController.getQuiz);

//add Question
router.patch("/:id/question/new", authenticateToken, newQuestionValidator, addQuestion);
router.delete("/:id/question/:questionId", authenticateToken, authorizeRoles('researcher'), quizController.deleteQuestion);

router.get('/count', quizController.countQuizzes); // check if admin before fetching... will add later tihi


router.get("/", getQuizzes);

export default router;
