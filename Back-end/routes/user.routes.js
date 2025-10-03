import express from 'express';
import { promoteUser } from "../controllers/user.controller.js";
import { authorizeRoles, authenticateToken } from "../middleware/auth.js";
import userController from "../controllers/user.controller.js"
import { uploadFile } from '../middleware/fileUpload.js';

const router = express.Router();


/**
 * @swagger
 * /api/v1/user/{id}/promote:
 *   patch:
 *     summary: Promote a user to 'researcher' or 'admin'
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         description: User ID to promote
 *         required: true
 *         schema:
 *           type: string
 *           example: "60d0fe4f5311236168a109ca"
 *     requestBody:
 *       description: New role for the user
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - role
 *             properties:
 *               role:
 *                 type: string
 *                 enum: [researcher, admin]
 *                 example: researcher
 *     responses:
 *       200:
 *         description: User role updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: Invalid role supplied
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Invalid role"
 *       404:
 *         description: User not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "User not found"
 *       500:
 *         description: Server error
 */
router.patch('/:id/promote', authenticateToken, authorizeRoles('admin'), promoteUser);
/**
 * @swagger
 * /api/v1/user/{id}/ban:
 *   patch:
 *     summary: Ban or unban a user (admin only)
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         description: User ID to ban/unban
 *         required: true
 *         schema:
 *           type: string
 *           example: "60d0fe4f5311236168a109ca"
 *     requestBody:
 *       description: Boolean flag to ban (true) or unban (false) the user
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - banned
 *             properties:
 *               banned:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: User ban status updated
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *       400:
 *         description: User is already in requested banned state
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "User is already banned."
 *       403:
 *         description: Attempt to ban an admin user is forbidden
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Cannot ban admin accounts"
 *       404:
 *         description: User not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "User not found"
 *       500:
 *         description: Server error
 */
router.patch('/:id/ban', authenticateToken, authorizeRoles('admin'), userController.banUser);

/**
 * @swagger
 * /api/v1/user/{id}:
 *   delete:
 *     summary: Delete a user by ID (admin only)
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         description: User ID to delete
 *         required: true
 *         schema:
 *           type: string
 *           example: "60d0fe4f5311236168a109ca"
 *     responses:
 *       204:
 *         description: User deleted successfully, no content returned
 *       403:
 *         description: Forbidden to delete admin accounts
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Cannot delete admin accounts"
 *       404:
 *         description: User not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "User not found"
 *       500:
 *         description: Server error
 */
router.delete('/:id', authenticateToken, authorizeRoles('admin'), userController.deleteUser);
/**
 * @swagger
 * /api/v1/user:
 *   get:
 *     summary: Retrieve all verified users
 *     tags:
 *       - Users
 *     responses:
 *       200:
 *         description: List of verified users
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
 *                       _id:
 *                         type: string
 *                         example: "60d0fe4f5311236168a109ca"
 *                       username:
 *                         type: string
 *                         example: "johndoe"
 *                       firstname:
 *                         type: string
 *                         example: "John"
 *                       lastname:
 *                         type: string
 *                         example: "Doe"
 *                       email:
 *                         type: string
 *                         example: "john@example.com"
 *                       role:
 *                         type: string
 *                         example: "participant"
 *                       isVerified:
 *                         type: boolean
 *                         example: true
 *                       isBanned:
 *                         type: boolean
 *                         example: false
 *       404:
 *         description: No verified users found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Users not found."
 *       500:
 *         description: Server error
 */
router.get('/', authenticateToken, authorizeRoles('admin'), userController.getUsers);

/**
 * @swagger
 * /api/v1/user/me/quizzes:
 *   get:
 *     summary: Get quizzes created by the authenticated researcher
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of quizzes created by the authenticated researcher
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
 *                       _id:
 *                         type: string
 *                         example: "60d21b4667d0d8992e610c85"
 *                       title:
 *                         type: string
 *                         example: "AI Image Detection Quiz"
 *                       description:
 *                         type: string
 *                         example: "A quiz to determine if users can detect AI-generated images."
 *                       researcherId:
 *                         type: string
 *                         example: "60d0fe4f5311236168a109ca"
 *                       published:
 *                         type: boolean
 *                         example: true
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2025-05-01T14:48:00.000Z"
 *       401:
 *         description: Unauthorized - missing or invalid token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Unauthorized"
 *       403:
 *         description: Forbidden - user is not a researcher
 *       404:
 *         description: No quizzes found for this user
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "No quizzes found."
 *       500:
 *         description: Server error
 */
router.get('/me/quizzes', authenticateToken, authorizeRoles('researcher'), userController.getOwnQuizzes);

//update profile img:
router.patch('/profileimg/new', authenticateToken, uploadFile, userController.updateProfileImg)

//retrives users info:
router.get('/userinfo', authenticateToken, userController.getUserInfo);

//update user bio:
router.patch('/update-bio', authenticateToken, userController.updateBio)

export default router;
