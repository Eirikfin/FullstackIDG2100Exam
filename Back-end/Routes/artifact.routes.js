import express from "express";
import { authenticateToken } from "../middleware/auth.js";
import { uploadFile } from "../Middleware/fileUpload.js";
import { addArtifact, deleteArtifact, getAllArtifacts, getArtifact } from "../Controllers/artifact.controller.js";

const router = express.Router();

//uploading an artifact:
router.post("/new", authenticateToken, uploadFile, addArtifact);
//get all artifacts with some queries:
router.get("/all", getAllArtifacts);
//get a single artifact:
router.get("/:id", getArtifact);
//delete an artifact:
router.delete("/:id", deleteArtifact);


export default router;