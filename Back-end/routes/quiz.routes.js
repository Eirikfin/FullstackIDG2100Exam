import express from "express";
import NewQuizValidator from "../validators/newQuiz.validator.js";
import newQuestionValidator from "../validators/newQuestion.validator.js";
import { uploadFile } from "../middleware/fileUpload.js";
import quizController from "../controllers/quiz.controllers.js";
import {
  authenticateToken,
  authorizeRoles,
  optionalAuthenticateToken,
  optionalAuthorizeRoles,
  requireResearcher,
} from "../middleware/auth.js";

const router = express.Router();

/**
 * @swagger
 * /api/v1/quizzes:
 *   get:
 *     summary: Get a list of quizzes (optionally filter by researcher ID or status)
 *     tags: [Quiz]
 *     parameters:
 *       - in: query
 *         name: researcherId
 *         schema:
 *           type: string
 *         description: Filter quizzes by researcher ID
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *         description: Sort field (e.g. -responseCount)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Limit number of results
 *     responses:
 *       200:
 *         description: List of quizzes retrieved successfully
 *       500:
 *         description: Server error
 */
router.get("/", quizController.getQuizzes);

/**
 * @swagger
 * /api/v1/quizzes/count:
 *   get:
 *     summary: Get total and recent quiz counts
 *     tags: [Quiz]
 *     responses:
 *       200:
 *         description: Successfully retrieved quiz counts
 *       500:
 *         description: Server error
 */
router.get("/count", authenticateToken, authorizeRoles('admin'), quizController.countQuizzes);

/**
 * @swagger
 * /api/v1/quizzes/new:
 *   post:
 *     summary: Create a new quiz
 *     tags: [Quiz]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [title]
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
 *         description: Quiz created
 *       400:
 *         description: Bad request
 */
router.post("/new", authenticateToken, uploadFile, NewQuizValidator, quizController.createQuiz);

/**
 * @swagger
 * /api/v1/quizzes/{id}/questions/new:
 *   patch:
 *     summary: Add a new question to a quiz
 *     tags: [Quiz]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the quiz
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [question]
 *             properties:
 *               question:
 *                 type: object
 *     responses:
 *       200:
 *         description: Question added
 *       404:
 *         description: Quiz not found
 */
router.patch("/:id/questions/new", requireResearcher, newQuestionValidator, quizController.addQuestion);

/**
 * @swagger
 * /api/v1/quizzes/{id}/questions/{questionId}:
 *   patch:
 *     summary: Update a quiz question
 *     tags: [Quiz]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: questionId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Question updated
 *       404:
 *         description: Question or quiz not found
 */
router.patch("/:id/questions/:questionId", requireResearcher, quizController.updateQuestion);

/**
 * @swagger
 * /api/v1/quizzes/{id}/questions/{questionId}:
 *   delete:
 *     summary: Delete a quiz question
 *     tags: [Quiz]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: questionId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Question deleted
 *       404:
 *         description: Not found
 */
router.delete("/:id/questions/:questionId", requireResearcher, quizController.deleteQuestion);

/**
 * @swagger
 * /api/v1/quizzes/{id}:
 *   get:
 *     summary: Get a quiz by ID
 *     tags: [Quiz]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Quiz found
 *       404:
 *         description: Quiz not found
 */
router.get("/:id", optionalAuthenticateToken, optionalAuthorizeRoles("researcher"), quizController.getQuiz);

/**
 * @swagger
 * /api/v1/quizzes/{id}:
 *   delete:
 *     summary: Delete a quiz
 *     tags: [Quiz]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Quiz deleted
 *       404:
 *         description: Not found
 */
router.delete("/:id", requireResearcher, quizController.deleteQuiz);

/**
 * @swagger
 * /api/v1/quizzes/{id}/responses:
 *   get:
 *     summary: Get quiz responses by quiz ID
 *     tags: [Quiz]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Responses retrieved
 *       404:
 *         description: Quiz not found
 */
router.get("/:id/responses", requireResearcher, quizController.getResponsesByQuizId);

/**
 * @swagger
 * /api/v1/quizzes/{id}/cover:
 *   patch:
 *     summary: Update quiz cover image
 *     tags: [Quiz]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Cover updated
 */
router.patch("/:id/cover", requireResearcher, uploadFile, quizController.updateQuizCover);

/**
 * @swagger
 * /api/v1/quizzes/{id}/status:
 *   patch:
 *     summary: Update quiz status (e.g., publish/unpublish)
 *     tags: [Quiz]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *     responses:
 *       200:
 *         description: Status updated
 */
router.patch("/:id/status", requireResearcher, quizController.updateQuizStatus);

export default router;