import express from 'express';
import visitController from "../Controllers/visit.controller.js"

const router = express.Router();

router.get('/', visitController.getWeeklyVisitors);
router.post('/new', visitController.addAndUpdateVisitor);

export default router;