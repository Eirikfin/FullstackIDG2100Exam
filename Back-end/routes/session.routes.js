import express from "express";
import { addAnswer, createSession } from "../controllers/session.controller.js";
import validateSession from "../validators/newSession-validator.js";

const router = express.Router();


//start a participant session:
router.post("/new", validateSession, createSession);
//add answer to session:
router.patch("/:id", addAnswer);

export default router;