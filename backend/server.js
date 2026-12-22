import 'dotenv/config';
import path from 'node:path';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { initDb } from './src/config/initDb.js';
import logger from './src/middleware/logger.js';
import notFound from './src/middleware/notFound.js';
import errorHandler from './src/middleware/errorHandler.js';
import authRoutes from './src/routes/authRoutes.js';
import adminRoutes from './src/routes/adminRoutes.js';
import petRoutes from './src/routes/petRoutes.js';
import medicalRoutes from './src/routes/medicalRoutes.js';
import scheduleRoutes from './src/routes/scheduleRoutes.js';
import guideRoutes from './src/routes/guideRoutes.js';

const app = express();
const PORT = Number(process.env.PORT) || 8000;

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());
app.use(logger);

app.use('/uploads', express.static(path.resolve('uploads')));

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Server is healthy',
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/pets', petRoutes);
app.use('/api/medical-records', medicalRoutes);
app.use('/api/schedules', scheduleRoutes);
app.use('/api/care-guides', guideRoutes);

app.use(notFound);
app.use(errorHandler);

const startServer = async () => {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();
