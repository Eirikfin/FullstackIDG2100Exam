import express from 'express';
import { serveUpload } from '../controllers/uploads.controller.js';
/* import { authenticateToken } from '../middleware/auth.js'; */

const router = express.Router();

router.get('/:filename', serveUpload);

export default router;