import express from "express";
import { addAnswer, addDemoGraphics, createSession, abandonSession, getParticipantResults, addSessionEmail } from "../controllers/session.controller.js";
import validateSession from "../validators/newSession-validator.js";


const router = express.Router();

//start a participant session:
router.post("/new", validateSession, createSession);
//add answer to session:
router.patch("/:id/answer", addAnswer);
//add demographics to session:
router.patch("/:id/demographics", addDemoGraphics);
// send an email with answers to the user if they input their email
//abandon a session:
router.patch("/:id/abandon", abandonSession);
//get a participants results:
router.get("/:id/result", getParticipantResults);
//add email to session:
router.post('/:id/email', addSessionEmail)

export default router;