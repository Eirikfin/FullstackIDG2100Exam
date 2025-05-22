import express from "express";
import { authenticateToken } from "../middleware/auth";
import { uploadFile } from "../Middleware/fileUpload";
import { addArtifact } from "../Controllers/artifact.controller";

const router = express.Router();

//uploading an artifact:

router.post("/new", authenticateToken, uploadFile, addArtifact);

export default router;