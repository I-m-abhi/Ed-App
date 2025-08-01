import express from 'express';
import authRoutes from './routes/auth.routes.js';
import errorHandleMiddleware from './middlewares/error.js';
import cors from 'cors';

import dotenv from 'dotenv';
dotenv.config();

import job from './config/cron.js';
job.start();

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

app.use('/api/auth', authRoutes);

// Error Handling Middleware
app.use(errorHandleMiddleware);

export default app;