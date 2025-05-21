import express from 'express';
import { promoteUser } from "../controllers/user.controller.js";
import { authorizeRoles, authenticateToken } from "../middleware/auth.js";

const router = express.Router();

router.patch('/users/:id/promote', authenticateToken, authorizeRoles('admin'), promoteUser);

export default router;