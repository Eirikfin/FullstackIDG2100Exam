import express from "express";
import { addAnswer, addDemoGraphics, createSession } from "../controllers/session.controller.js";
import validateSession from "../validators/newSession-validator.js";

const router = express.Router();


//start a participant session:
router.post("/new", validateSession, createSession);

//add answer to session:
router.patch("/:id/answer", addAnswer);
//add demographics to session:
router.patch("/:id/demographics", addDemoGraphics);


export default router;