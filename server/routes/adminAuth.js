import express from 'express';
import { login, getMe } from '../controllers/adminAuthController.js';
import { authenticateAdmin } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', login);
router.get('/me', authenticateAdmin, getMe);

export default router;