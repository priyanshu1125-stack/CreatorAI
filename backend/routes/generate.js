import express from 'express';
import { generateContentWorkflow } from '../controllers/generateController.js';

const router = express.Router();

// POST /api/generate
router.post('/', generateContentWorkflow);

export default router;
