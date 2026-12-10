import express from 'express';
import interviewRoutes from '../routes/interview.route.js'
import authRoutes from '../routes/auth.route.js'
import cors from 'cors'
import cookieParser from 'cookie-parser'
export const app = express();
app.use(cors({
    origin: "http://localhost:5173",
    credentials:true
}))
app.use(cookieParser())
app.use(express.json());
app.use('/api/interview', interviewRoutes);
app.use('/api/auth', authRoutes);