import express from "express";
import { authenticateToken } from "../middleware/auth.js";
import { uploadFile } from "../middleware/fileUpload.js";
import { addArtifact, deleteArtifact, getAllArtifacts, getArtifact, getUserArtifacts } from "../controllers/artifact.controller.js";
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import Session from '../models/session.model.js';
import Artifact from '../models/artifacts.model.js';

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

router.get('/file/:filename', authenticateToken, async (req, res) => {
    const { filename } = req.params;
    const { quizId } = req.query;

    const visitorId = req.user.visitorId || req.cookies.visitorId;
    if (!visitorId) {
        return res.status(401).json({ message: "No visitorId found" });
    }

    const artifact = await Artifact.findOne({ "artifact.name": filename });
    if (!artifact) {
        return res.status(404).json({ message: "Artifact not found" });
    }

    const quizIdToCheck = artifact.quizId || quizId;
    if (!quizIdToCheck) {
        return res.status(400).json({ message: "Quiz ID required" });
    }

    const activeSession = await Session.findOne({
        quizId: quizIdToCheck,
        visitorId: visitorId,
        status: "active"
    });

    if (!activeSession) {
        return res.status(403).json({ message: "Forbidden: No active session for this quiz" });
    }

    const filePath = path.join(__dirname, '../../uploads', filename);
    if (!fs.existsSync(filePath)) {
        return res.status(404).json({ message: "File not found" });
    }
    res.sendFile(filePath);
});

//uploading an artifact:
/**
 * @swagger
 * /api/v1/artifacts/new:
 *   post:
 *     summary: Upload a new artifact
 *     tags:
 *       - Artifacts
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Artifact uploaded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                 userId:
 *                   type: string
 *                 artifact:
 *                   type: object
 *                   properties:
 *                     name:
 *                       type: string
 *                     path:
 *                       type: string
 *                     mediaType:
 *                       type: string
 *                       enum: [image, video, audio, text]
 *       400:
 *         description: No file was uploaded
 *       403:
 *         description: Must be researcher or admin to upload artifacts
 *       500:
 *         description: Server error
 */
router.post("/new", authenticateToken, uploadFile, addArtifact);

//get all artifacts with some queries:
/**
 * @swagger
 * /api/v1/artifacts/all:
 *   get:
 *     summary: Get all artifacts with pagination and optional mediaType filter
 *     tags:
 *       - Artifacts
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 8
 *         description: Number of artifacts per page
 *       - in: query
 *         name: mediaType
 *         schema:
 *           type: string
 *           enum: [image, video, audio, text]
 *         description: Filter artifacts by media type
 *     responses:
 *       200:
 *         description: A paginated list of artifacts
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 artifacts:
 *                   type: array
 *                   items:
 *             
 *                 page:
 *                   type: integer
 *                 limit:
 *                   type: integer
 *                 totalPages:
 *                   type: integer
 *                 totalArtifacts:
 *                   type: integer
 *       500:
 *         description: Server error
 */
router.get("/all", getAllArtifacts);


router.get("/user", authenticateToken,  getUserArtifacts)




//get a single artifact:
/**
 * @swagger
 * /api/v1/artifacts/{id}:
 *   get:
 *     summary: Get a single artifact by ID
 *     tags:
 *       - Artifacts
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Artifact ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Artifact found
 *         content:
 *           application/json:
 *             schema:
 *       404:
 *         description: Artifact not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Artifact not found
 *       500:
 *         description: Server error
 */
router.get("/:id", getArtifact);

//delete an artifact:
/**
 * @swagger
 * /api/v1/artifacts/{id}:
 *   delete:
 *     summary: Delete an artifact by ID (only owner allowed)
 *     tags:
 *       - Artifacts
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Artifact ID to delete
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Artifact deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Artifact deleted
 *       403:
 *         description: Forbidden - user not owner
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Can't delete another researcher's artifact
 *       404:
 *         description: Artifact not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Artifact not found
 *       500:
 *         description: Server error
 */
router.delete("/:id", deleteArtifact);




export default router;