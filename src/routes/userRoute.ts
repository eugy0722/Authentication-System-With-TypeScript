import { getUser } from '../controllers/userController.ts';
import express from 'express';

const router = express.Router();

router.get('/', getUser);

export default router;