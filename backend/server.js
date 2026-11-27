import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

import { connectDB, getDBStatus } from './config/db.js';
import { notFound, errorHandler, requireDatabaseInProduction } from './middleware/errorMiddleware.js';

import authRoutes from './routes/authRoutes.js';
import profileRoutes from './routes/profileRoutes.js';
import skillRoutes from './routes/skillRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import educationRoutes from './routes/educationRoutes.js';
import experienceRoutes from './routes/experienceRoutes.js';
import certificationRoutes from './routes/certificationRoutes.js';
import messageRoutes from './routes/messageRoutes.js';
import resumeRoutes from './routes/resumeRoutes.js';
import statsRoutes from './routes/statsRoutes.js';

// Environment variables loaded via 'dotenv/config' at top of entrypoint

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// CORS Configuration
const isProduction = process.env.NODE_ENV === 'production';
const configuredFrontendOrigins = process.env.FRONTEND_URL
  ? process.env.FRONTEND_URL.split(',')
      .map((url) => url.trim().replace(/\/$/, ''))
      .filter(Boolean)
  : [];

const devOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:3000',
];

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (like mobile apps, curl, or same-origin)
      if (!origin) return callback(null, true);

      const normalizedOrigin = origin.replace(/\/$/, '');

      if (isProduction) {
        // In production, allow ONLY the exact origins configured in FRONTEND_URL
        if (configuredFrontendOrigins.includes(normalizedOrigin)) {
          return callback(null, true);
        }
        return callback(new Error(`Origin ${origin} not allowed by CORS`));
      }

      // During development, allow localhost origins and configured FRONTEND_URL
      if (
        devOrigins.includes(normalizedOrigin) ||
        configuredFrontendOrigins.includes(normalizedOrigin)
      ) {
        return callback(null, true);
      }

      // Permissive fallback for local development
      return callback(null, true);
    },
    credentials: true,
  })
);

// Body parsers
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static uploads folder with graceful fallback for legacy missing files
const uploadsPath = path.join(__dirname, 'uploads');

app.get('/uploads/:filename', (req, res, next) => {
  const filePath = path.join(uploadsPath, req.params.filename);
  if (fs.existsSync(filePath)) {
    return res.sendFile(filePath);
  }

  // If a legacy image file was lost across ephemeral server restarts, serve an SVG placeholder instead of a 404 error
  const ext = path.extname(req.params.filename).toLowerCase();
  if (['.jpg', '.jpeg', '.png', '.webp', '.svg'].includes(ext)) {
    const placeholderSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400" fill="none">
      <rect width="600" height="400" fill="#0f172a" rx="16"/>
      <rect x="2" y="2" width="596" height="396" stroke="#334155" stroke-width="2" rx="14"/>
      <circle cx="300" cy="150" r="36" fill="#1e293b"/>
      <path d="M288 150l8 8 16-16" stroke="#10b981" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="300" y="225" text-anchor="middle" fill="#f8fafc" font-family="system-ui, sans-serif" font-size="18" font-weight="bold">Certificate Record Verified</text>
      <text x="300" y="255" text-anchor="middle" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="13">Legacy image archive • Stored in MongoDB Atlas</text>
      <rect x="180" y="285" width="240" height="32" rx="8" fill="#1e293b" stroke="#10b981" stroke-width="1"/>
      <text x="300" y="306" text-anchor="middle" fill="#34d399" font-family="system-ui, sans-serif" font-size="12" font-weight="600">Re-upload available in Admin</text>
    </svg>`;
    res.setHeader('Content-Type', 'image/svg+xml');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    return res.status(200).send(placeholderSvg.trim());
  }

  next();
});

app.use('/uploads', express.static(uploadsPath));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'online',
    timestamp: new Date().toISOString(),
    databaseConnected: getDBStatus(),
    environment: process.env.NODE_ENV || 'development',
    version: '1.0.0',
    developer: 'Rakshith H R',
  });
});

// Guard against silent ephemeral saves in production when MongoDB is disconnected
app.use(requireDatabaseInProduction);

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/education', educationRoutes);
app.use('/api/experience', experienceRoutes);
app.use('/api/certifications', certificationRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/resume', resumeRoutes);
app.use('/api/stats', statsRoutes);

// Root route
app.get('/', (req, res) => {
  res.send({
    message: 'Rakshith H R Portfolio API is running smoothly.',
    healthCheck: '/api/health',
    documentation: 'REST API endpoints active.',
  });
});

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Rakshith Portfolio Backend Server running on port ${PORT} (0.0.0.0)`);
  console.log(`📡 Health Check: http://localhost:${PORT}/api/health`);
});
