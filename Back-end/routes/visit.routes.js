import express from 'express';
import { authorizeRoles, authenticateToken } from "../middleware/auth.js";
import visitController from "../controllers/visit.controller.js"

const router = express.Router();

/**
 * @swagger
 * /api/v1/visit:
 *   get:
 *     summary: Get number of unique visitors in the past 7 days
 *     tags:
 *       - Visitors
 *     responses:
 *       200:
 *         description: Number of unique visitors within the past week
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: integer
 *                   example: 42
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
router.get('/', authenticateToken, authorizeRoles('admin'), visitController.getWeeklyVisitors);

/**
 * @swagger
 * /api/v1/visit/new:
 *   post:
 *     summary: Track or update a visitor by setting a visitorId cookie
 *     tags:
 *       - Visitors
 *     responses:
 *       200:
 *         description: Visitor added or updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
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

router.post('/new', visitController.addAndUpdateVisitor);

export default router;


