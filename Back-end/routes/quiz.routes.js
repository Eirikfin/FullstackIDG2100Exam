import express from "express"
import NewQuizValidator from "../validators/newQuiz.validator.js"
import newQuestionValidator from "../validators/newQuestion.validator.js"
import { uploadFile } from "../middleware/fileUpload.js"
<<<<<<< Updated upstream
import quizController from "../controllers/quiz.controllers.js"
import { authenticateToken, optionalAuthenticateToken, optionalAuthorizeRoles, requireResearcher } from "../middleware/auth.js"
=======
import { addQuestion, createQuiz, getQuiz, quizController } from "../controllers/quiz.controllers.js"
import { authenticateToken } from "../middleware/auth.js"


>>>>>>> Stashed changes

const router = express.Router();

router.get("/", quizController.getQuizzes);
router.get('/count', quizController.countQuizzes); // check if admin before fetching... will add later tihi
//get a quiz on id:
router.get("/:id", getQuiz);

// get, update, and delete a quiz on id:
router.get("/:id", optionalAuthenticateToken, optionalAuthorizeRoles('researcher'), quizController.getQuiz);
router.delete("/:id", requireResearcher, quizController.deleteQuiz);
router.patch("/:id/cover", requireResearcher, uploadFile, quizController.updateQuizCover);
router.patch('/:id/status', requireResearcher, quizController.updateQuizStatus);
router.get("/", quizController.getQuizzes);

export default router;
