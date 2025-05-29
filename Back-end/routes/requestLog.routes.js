import express from 'express';
import { authorizeRoles, authenticateToken } from "../middleware/auth.js";
import requestLogController from "../controllers/requestLog.controller.js"

const router = express.Router();

/**
 * @swagger
 * /api/v1/request-logs:
 *   get:
 *     summary: Get request metrics for today (hourly counts)
 *     tags:
 *       - RequestLogs
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Array of request log entries for today
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       hour:
 *                         type: string
 *                         format: date-time
 *                         example: '2025-05-29T00:00:00.000Z'
 *                       count:
 *                         type: integer
 *                         example: 42
 *       401:
 *         description: Unauthorized - missing or invalid token
 *       403:
 *         description: Forbidden - insufficient permissions (admin role required)
 */
router.get('/', authenticateToken, authorizeRoles('admin'), requestLogController.getRequestMetrics);

export default router;
