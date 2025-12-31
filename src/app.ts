/**
 * app.ts
 *
 * Express 애플리케이션 설정
 */

import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { errorHandler } from './middlewares/error.middleware';
import routes from './routes';

dotenv.config();

const app = express();

// ========== Middlewares ==========
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS 설정
const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',') || [];
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
}));

// ========== Routes ==========
app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'OK', message: 'EcoGuardians API Server is running' });
});

// API 라우트
app.use('/api', routes);

// ========== Error Handler ==========
app.use(errorHandler);

export default app;
