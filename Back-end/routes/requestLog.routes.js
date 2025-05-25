import express from 'express';
import { authorizeRoles, authenticateToken } from "../middleware/auth.js";
import requestLogController from "../controllers/requestLog.controller.js"

const router = express.Router();

router.get('/', authenticateToken, authorizeRoles('admin'), requestLogController.getRequestMetrics);

export default router;
