import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/authRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import errorMiddleware from './middleware/errorMiddleware.js';
import AppError from './utils/AppError.js';

const app = express();

// 1. CORS Configuration
// Allow frontend origin and permit credentials (cookies)
const corsOptions = {
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};
app.use(cors(corsOptions));

// 2. Parsers
app.use(express.json());
app.use(cookieParser());

// 3. Routing Middleware
app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);

// 4. Handle Undefined Routes
app.all('*', (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// 5. Global Error Handling Middleware
app.use(errorMiddleware);

export default app;
