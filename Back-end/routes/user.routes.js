import express from 'express';
import { promoteUser } from "../controllers/user.controller.js";
import { authorizeRoles, authenticateToken } from "../middleware/auth.js";
import userController from "../controllers/user.controller.js"

const router = express.Router();

router.patch('/:id/promote', authenticateToken, authorizeRoles('admin'), promoteUser);
router.patch('/:id/ban', authenticateToken, authorizeRoles('admin'), userController.banUser);
router.delete('/:id', authenticateToken, authorizeRoles('admin'), userController.deleteUser);
router.get('/', userController.getUsers);
router.get('/me/quizzes', authenticateToken, authorizeRoles('researcher'), userController.getOwnQuizzes);

export default router;
