import express from "express"
import NewQuizValidator from "../validators/newQuiz.validator.js"
import newQuestionValidator from "../validators/newQuestion.validator.js"
import { uploadFile } from "../middleware/fileUpload.js"
import quizController from "../controllers/quiz.controllers.js"
import { authenticateToken, optionalAuthenticateToken, optionalAuthorizeRoles, requireResearcher } from "../middleware/auth.js"
import swaggerJSDoc from "swagger-jsdoc"

const router = express.Router();

// router.get('/', quizController.getQuizzes);
//creating a new Quiz:
/**
 * @swagger
 * /api/v1/quizzes/new:
 *   post:
 *     summary: Creating a new Quiz
 *     tags:
 *       - Quiz
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Quiz created successfully
 *       400:
 *         description: Bad request
 *       403:
 *         description: Unauthorized
 */
router.post("/new", authenticateToken, uploadFile, NewQuizValidator, quizController.createQuiz);

//add Question
/**
 * @swagger
 * /api/v1/quizzes/question/new:
 *   patch:
 *     summary: Adding question to quiz
 *     tags:
 *       - Quiz
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               question:
 *                 type: object
 *                 properties:
 *                   questionType:
 *                     type: string
 *                     enum: [isAi, selectAi]
 *                     example: isAi
 *                   questionText:
 *                     type: string
 *                     example: "Which one is AI-generated?"
 *                   artifacts:
 *                     type: array
 *                     minItems: 1
 *                     items:
 *                       type: object
 *                       properties:
 *                         path:
 *                           type: string
 *                           example: "/uploads/image1.png"
 *                         mediaType:
 *                           type: string
 *                           enum: [image, video, audio, text]
 *                         aiGenerated:
 *                           type: boolean
 *                   correctAnswer:
 *                     type: string
 *                     example: "artifact1"
 *                   explaination:
 *                     type: object
 *                     properties:
 *                       technical:
 *                         type: string
 *                         example: "The lighting is unnatural in this image."
 *                       considerations:
 *                         type: string
 *                         example: "Ethical implications of deepfakes."
 *             required:
 *               - question
 *     responses:
 *       200:
 *         description: Added Question!
 *       404:
 *         description: Quiz was not found
 *       403:
 *         description: Unauthorized
 */
router.patch("/:id/question/new", authenticateToken, newQuestionValidator, quizController.addQuestion);
/**
 * @swagger
 * /api/v1/quizzes/count:
 *   get:
 *     summary: Get the total number of quizzes and how many were created in the last week
 *     tags:
 *       - Quiz
 *     responses:
 *       200:
 *         description: Successfully retrieved quiz counts
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalQuizzes:
 *                   type: integer
 *                   example: 128
 *                 quizzesLastWeek:
 *                   type: integer
 *                   example: 12
 *       500:
 *         description: Internal server error
 */
// router.get('/count', quizController.countQuizzes); // check if admin before fetching... will add later tihi

//creating a new Quiz:
// router.post("/new", authenticateToken, uploadFile, NewQuizValidator, quizController.createQuiz);

// add, update, and delete question
// router.patch("/:id/questions/new", authenticateToken, newQuestionValidator, quizController.addQuestion);
// router.patch("/:id/questions/:questionId", requireResearcher, quizController.updateQuestion);
// router.delete("/:id/questions/:questionId", requireResearcher, quizController.deleteQuestion);

// get, update, and delete a quiz on id:
// router.get("/:id", optionalAuthenticateToken, optionalAuthorizeRoles('researcher'), quizController.getQuiz);
// router.delete("/:id", requireResearcher, quizController.deleteQuiz);
// router.get("/:id/responses", requireResearcher, quizController.getResponsesByQuizId);
// router.patch("/:id/cover", requireResearcher, uploadFile, quizController.updateQuizCover);
// router.patch('/:id/status', requireResearcher, quizController.updateQuizStatus);

//get a quiz on id:
/**
 * @swagger
 * /api/v1/quizzes/{id}:
 *   get:
 *     summary: Get a quiz by its ID
 *     tags:
 *       - Quiz
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the quiz to retrieve
 *     responses:
 *       200:
 *         description: Successfully retrieved the quiz
 *         content:
 *           application/json:
 *             
 *       404:
 *         description: Quiz not found
 *       500:
 *         description: Server error
 */
router.get("/:id", quizController.getQuiz);

/**
 * @swagger
 * /api/v1/quizzes/:
 *   get:
 *     summary: Get a list of quizzes (optionally filter by researcher or published status)
 *     tags:
 *       - Quiz
 *     parameters:
 *       - in: query
 *         name: researcherId
 *         schema:
 *           type: string
 *         description: Filter quizzes by researcher ID
 *       - in: query
 *         name: published
 *         schema:
 *           type: boolean
 *         description: Filter quizzes by published status (true/false)
 *     responses:
 *       200:
 *         description: List of quizzes retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 quizzes:
 *                   type: array
 *                   items:
 *                   
 *       500:
 *         description: Server error
 */
router.get("/", quizController.getQuizzes);

export default router;