// Mostly taken from Oblig 3, VulcanicLogic / Adrian
import express from "express"
import { getAllResearchers, getResearcherById, deleteResearcher} from "../controllers/researcher.controllers.js"

const router = express.Router();

// GET /api/researchers
router.get('/', getAllResearchers);

// GET /api/researchers/:id
router.get('/:id', getResearcherById);

// DELETE /api/researchers/:id
router.delete('/:id', deleteResearcher)


export default router;