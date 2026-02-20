import express from 'express';
import OpenAI from 'openai';
import authMiddleware from '../middleware/auth.js';
import { AiService } from '../services/ai.service.js';
import { AiController } from '../controllers/ai.controller.js';

const router = express.Router();

let openai;
if (process.env.OPENAI_API_KEY) {
    openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
} else {
    console.warn("OPENAI_API_KEY not found in environment. AI suggestions will mock a response.");
}

const aiService = new AiService(openai);
const aiController = new AiController(aiService);

router.use(authMiddleware);
router.post('/suggest', aiController.suggest);

export default router;
 