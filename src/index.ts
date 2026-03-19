import express from 'express';
import dotenv from 'dotenv';
import userRouter from './routes/userRoute.ts';
import authRouter from './routes/authRoute.ts';
import connectDB from './config/database';
import cookieParser from 'cookie-parser';
import authenticateUser from './middlewares/authMiddleware.ts';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

app.use(express.json());
app.use(cookieParser());
app.use('/api', authRouter);
app.use('/api/user', authenticateUser, userRouter);

app.get('/', (req, res) => {
    res.send('JWT Authentication System is running!');
});

app.listen(PORT, () => {
    console.log('Server is running on http://localhost:' + PORT);
});