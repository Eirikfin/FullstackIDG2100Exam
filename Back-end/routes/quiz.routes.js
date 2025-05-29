import express from "express"
import NewQuizValidator from "../validators/newQuiz.validator.js"
import newQuestionValidator from "../validators/newQuestion.validator.js"
import { uploadFile } from "../middleware/fileUpload.js"
import quizController from "../controllers/quiz.controllers.js"
import { authenticateToken, optionalAuthenticateToken, optionalAuthorizeRoles, requireResearcher } from "../middleware/auth.js"

const router = express.Router();

router.get("/", quizController.getQuizzes);
router.get('/count', quizController.countQuizzes); // check if admin before fetching... will add later tihi

//creating a new Quiz:
router.post("/new", authenticateToken, uploadFile, NewQuizValidator, quizController.createQuiz);

// add, update, and delete question
router.patch("/:id/questions/new", authenticateToken, newQuestionValidator, quizController.addQuestion);
router.patch("/:id/questions/:questionId", requireResearcher, quizController.updateQuestion);
router.delete("/:id/questions/:questionId", requireResearcher, quizController.deleteQuestion);

// get, update, and delete a quiz on id:
router.get("/:id", optionalAuthenticateToken, optionalAuthorizeRoles('researcher'), quizController.getQuiz);
router.delete("/:id", requireResearcher, quizController.deleteQuiz);
router.get("/:id/responses", requireResearcher, quizController.getResponsesByQuizId);
router.patch("/:id/cover", requireResearcher, uploadFile, quizController.updateQuizCover);
router.patch('/:id/status', requireResearcher, quizController.updateQuizStatus);
router.get("/", quizController.getQuizzes);

export default router;
