import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes';
import studentRoutes from './routes/studentRoutes';
import lessonRoutes from './routes/lessonRoutes';
import aiRoutes from './routes/aiRoutes';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/lessons', lessonRoutes);
app.use('/api/ai', aiRoutes);

export default app;
