import express from "express";
import { addAnswer, addDemoGraphics, createSession, abandonSession, getParticipantResults, addSessionEmail, QuizResultsForParticipant } from "../controllers/session.controller.js";
import validateSession from "../validators/newSession-validator.js";


const router = express.Router();

//start a participant session:
/**
 * @swagger
 * /api/v1/sessions/new:
 *   post:
 *     summary: Create a new session
 *     tags:
 *       - Sessions
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - quizId
 *               - startTime
 *               - status
 *             properties:
 *               quizId:
 *                 type: string
 *                 description: The ID of the quiz to start a session for
 *                 example: "60d0fe4f5311236168a109ca"
 *               startTime:
 *                 type: string
 *                 format: date-time
 *                 description: The start time of the session
 *                 example: "2025-05-29T14:00:00Z"
 *               status:
 *                 type: string
 *                 description: Status of the session
 *                 example: "active"
 *     responses:
 *       200:
 *         description: Session created successfully
 *         content:
 *           application/json:
 *             schema:
 *       400:
 *         description: Bad request - missing or invalid fields
 *       401:
 *         description: Unauthorized - invalid or missing token
 *       500:
 *         description: Server error
 */
router.post("/new", validateSession, createSession);

//add answer to session:
/**
 * @swagger
 * /api/v1/sessions/{id}/answer:
 *   patch:
 *     summary: Add an answer to a session
 *     tags:
 *       - Sessions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         description: Session ID
 *         required: true
 *         schema:
 *           type: string
 *           example: "60d0fe4f5311236168a109ca"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - questionId
 *               - selectedAnswer
 *               - isCorrect
 *               - timetaken
 *             properties:
 *               questionId:
 *                 type: string
 *                 description: ID of the question answered
 *                 example: "60d0fe4f5311236168a109cb"
 *               selectedAnswer:
 *                 type: string
 *                 description: Participant's selected answer
 *                 example: "Option A"
 *               isCorrect:
 *                 type: boolean
 *                 description: Whether the selected answer is correct
 *                 example: true
 *               timetaken:
 *                 type: integer
 *                 description: Time taken (in milliseconds) to answer the question since session start
 *                 example: 15000
 *     responses:
 *       200:
 *         description: Answer added successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 questionId:
 *                   type: string
 *                 selectedAnswer:
 *                   type: string
 *                 isCorrect:
 *                   type: boolean
 *                 timetaken:
 *                   type: integer
 *       404:
 *         description: Session not found
 *       500:
 *         description: Server error
 */
router.patch("/:id/answer", addAnswer);

//add demographics to session:
/**
 * @swagger
 * /api/v1/sessions/{id}/demographics:
 *   patch:
 *     summary: Add demographics data and optionally conclude a session
 *     tags:
 *       - Sessions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         description: Session ID to update
 *         required: true
 *         schema:
 *           type: string
 *           example: "60d0fe4f5311236168a109ca"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 description: Session status (e.g. "completed", "in-progress")
 *                 example: "completed"
 *               demographics:
 *                 type: object
 *                 description: Demographic information about the participant
 *                 example: 
 *                   age: 30
 *                   gender: "female"
 *                   education: "Bachelor's Degree"
 *               endTime:
 *                 type: string
 *                 format: date-time
 *                 description: Session end timestamp
 *                 example: "2025-05-29T12:34:56Z"
 *     responses:
 *       200:
 *         description: Session updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 session:
 *                   type: object
 *                   description: Updated session object
 *       404:
 *         description: Session Id was not found
 *       500:
 *         description: Server error
 */
router.patch("/:id/demographics", addDemoGraphics);

//abandon a session:
/**
 * @swagger
 * /api/v1/sessions/{id}/abandon:
 *   patch:
 *     summary: Abandon a session by updating its status
 *     tags:
 *       - Sessions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         description: Session ID to abandon
 *         required: true
 *         schema:
 *           type: string
 *           example: "60d0fe4f5311236168a109ca"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 description: New status to set (e.g., "abandoned")
 *                 example: "abandoned"
 *     responses:
 *       200:
 *         description: Session was abandoned successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Session was abandoned"
 *       404:
 *         description: Session Id was not found
 *       500:
 *         description: Server error
 */
router.patch("/:id/abandon", abandonSession);

//get a participants results:
/**
 * @swagger
 * /api/v1/sessions/{id}/result:
 *   get:
 *     summary: Get results for a participant's session
 *     tags:
 *       - Sessions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         description: Session ID of the participant
 *         required: true
 *         schema:
 *           type: string
 *           example: "60d0fe4f5311236168a109ca"
 *     responses:
 *       200:
 *         description: Participant results retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalAnswers:
 *                   type: integer
 *                   example: 10
 *                 correctAnswers:
 *                   type: integer
 *                   example: 7
 *                 totalTime:
 *                   type: number
 *                   description: Total time in seconds
 *                   example: 125.4
 *                 answers:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       questionId:
 *                         type: string
 *                         example: "609c0e2f5f1b2c001f1c4e92"
 *                       selectedAnswer:
 *                         type: string
 *                         example: "Option B"
 *                       isCorrect:
 *                         type: boolean
 *                         example: true
 *                       timetaken:
 *                         type: number
 *                         description: Time taken to answer in seconds
 *                         example: 12.5
 *       404:
 *         description: Session was not found
 *       500:
 *         description: Server error
 */
router.get("/:id/result", getParticipantResults);

//add email to session:
/**
 * @swagger
 * /api/v1/sessions/{id}/email:
 *   post:
 *     summary: Add email to a session and send quiz results via email
 *     tags:
 *       - Sessions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         description: Session ID
 *         required: true
 *         schema:
 *           type: string
 *           example: "60d0fe4f5311236168a109ca"
 *     requestBody:
 *       description: Email to add to the session
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "participant@example.com"
 *     responses:
 *       200:
 *         description: Email saved and results sent successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Email saved and results sent"
 *       404:
 *         description: Session not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Session not found"
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Server error"
 */
router.post('/:id/email', addSessionEmail);

router.get('/all/quiz/:id', QuizResultsForParticipant);

export default router;