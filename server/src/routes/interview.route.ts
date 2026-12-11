import { Router } from 'express';
import { createInterview, handleInterview } from '../controllers/interview.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const router = Router();

router.post('/start/:interviewId', authMiddleware, handleInterview);
router.post('/create', authMiddleware, createInterview);

export default router;