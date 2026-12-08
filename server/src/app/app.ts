import express from 'express';
import interviewRoutes from '../routes/interview.route.js'
import authRoutes from '../routes/auth.route.js'
export const app = express();
app.use(express.json());
app.use('/api/interview', interviewRoutes);
app.use('/api/auth', authRoutes);