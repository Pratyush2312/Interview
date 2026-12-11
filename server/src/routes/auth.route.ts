import { Router } from 'express';
import { getMe, handleLogin, handleRegister, refreshTokens } from '../controllers/auth.controller.js';
import { authMiddleware } from './../middleware/auth.middleware.js';

const router = Router();

router.post('/register', handleRegister);
router.post('/login', handleLogin);
router.post('/me', authMiddleware, getMe);
router.post('/refresh', refreshTokens);
export default router;