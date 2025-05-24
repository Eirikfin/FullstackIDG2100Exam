import express from "express";
import { createSession } from "../controllers/session.controller.js";
import validateSession from "../validators/newSession-validator.js";

const router = express.Router();


//start a participant session:
router.post("/new", validateSession, createSession);

export default router;