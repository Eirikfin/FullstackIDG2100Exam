import express from "express"
import NewQuizValidator from "../validators/newQuiz.validator.js"
import newQuestionValidator from "../validators/newQuestion.validator.js"
import { uploadFile } from "../middleware/fileUpload.js"
import quizController from "../controllers/quiz.controllers.js"
import { authenticateToken } from "../middleware/auth.js"
import { optionalAuthenticateToken, optionalAuthorizeRoles, requireResearcher } from "../middleware/auth.js"




const router = express.Router();

router.get("/", quizController.getQuizzes);
router.get('/count', quizController.countQuizzes); // check if admin before fetching... will add later tihi
//get a quiz on id:
router.get("/:id", quizController.getQuiz);

// get, update, and delete a quiz on id:
router.get("/:id", optionalAuthenticateToken, optionalAuthorizeRoles('researcher'), quizController.getQuiz);
router.delete("/:id", requireResearcher, quizController.deleteQuiz);
router.get("/:id/responses", requireResearcher, quizController.getResponsesByQuizId);
router.patch("/:id/cover", requireResearcher, uploadFile, quizController.updateQuizCover);
router.patch('/:id/status', requireResearcher, quizController.updateQuizStatus);
router.get("/", quizController.getQuizzes);

export default router;
