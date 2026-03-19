import { loginUser, logoutUser, registerUser } from '../controllers/authController.ts';
import express from 'express';
const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser);

export default router;