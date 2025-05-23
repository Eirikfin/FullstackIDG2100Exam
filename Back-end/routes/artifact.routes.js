import express from "express";
import { authenticateToken } from "../middleware/auth.js";
import { uploadFile } from "../middleware/fileUpload.js";
import { addArtifact } from "../controllers/artifact.controller.js";

const router = express.Router();

//uploading an artifact:

router.post("/new", authenticateToken, uploadFile, addArtifact);

export default router;