import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';

import { connectDB } from './config/db.js';
import { ensureSeeded } from './utils/seed.js';
import { apiLimiter } from './middleware/rateLimiter.js';
import { errorHandler } from './middleware/errorHandler.js';
import { UPLOADS_DIR } from './services/uploadService.js';

import authRoutes from './routes/authRoutes.js';
import enquiryRoutes from './routes/enquiryRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import serviceRoutes from './routes/serviceRoutes.js';
import interiorRoutes from './routes/interiorRoutes.js';
import galleryRoutes from './routes/galleryRoutes.js';
import model3dRoutes from './routes/model3dRoutes.js';
import settingsRoutes from './routes/settingsRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const app = express();
const PORT = Number(process.env.PORT || 5000);

// Trust Vercel edge proxy headers for rate limiting & IP detection
app.set('trust proxy', 1);

const explicitOrigins = (process.env.FRONTEND_URL || 'http://localhost:3000')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

if (process.env.VERCEL_URL) {
  explicitOrigins.push(`https://${process.env.VERCEL_URL}`);
}
if (process.env.VERCEL_BRANCH_URL) {
  explicitOrigins.push(`https://${process.env.VERCEL_BRANCH_URL}`);
}
if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  explicitOrigins.push(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
}

const allowedOrigins = Array.from(new Set(explicitOrigins));

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('CORS origin not allowed'));
    },
    credentials: true,
  })
);
app.use(compression());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));
app.use(cookieParser());
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use('/api', apiLimiter);

// Ensure DB connection & idempotent seed once per serverless cold start
let initPromise = null;
app.use(async (req, res, next) => {
  try {
    if (!initPromise) {
      initPromise = (async () => {
        await connectDB();
        await ensureSeeded();
      })();
    }
    await initPromise;
    return next();
  } catch (err) {
    initPromise = null;
    return next(err);
  }
});

// Serve local fallback uploads safely
app.use('/uploads', express.static(UPLOADS_DIR));

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'lavins-constructions-api',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/enquiries', enquiryRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/interiors', interiorRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/models', model3dRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'API route not found' });
});

app.use(errorHandler);

async function startServer() {
  await connectDB();
  await ensureSeeded();
  app.listen(PORT, () => {
    console.log(`[Server] LAVINS Constructions API running on http://localhost:${PORT}`);
  });
}

if (
  !process.env.VERCEL &&
  process.argv[1] &&
  path.resolve(process.argv[1]) === __filename
) {
  startServer().catch((err) => {
    console.error('[Server] Startup failed:', err);
    process.exit(1);
  });
}

export default app;
export { app, startServer };
