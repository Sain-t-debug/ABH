import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

import { connectDB, disconnectDB } from './config/db.js';
import { apiLimiter } from './middleware/rateLimiter.js';
import { errorHandler } from './middleware/errorHandler.js';

import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import reviewRoutes from './routes/reviewRoutes.js';
import storeRoutes from './routes/storeRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';
import User from './models/User.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config();

const app = express();

// Security Middlewares
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' }
  })
);

// CORS Configuration
const clientUrl = (process.env.CLIENT_URL || process.env.FRONTEND_URL || '').replace(/\/$/, '');
const allowedOrigins = [
  clientUrl,
  'http://localhost:5173',
  'http://localhost:3000',
  'http://127.0.0.1:5173'
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // allow requests with no origin like curl, mobile apps, or server-to-server
      if (!origin) return callback(null, true);
      const cleanOrigin = origin.replace(/\/$/, '');
      if (
        allowedOrigins.includes(cleanOrigin) ||
        cleanOrigin.endsWith('.onrender.com') ||
        process.env.NODE_ENV !== 'production'
      ) {
        return callback(null, true);
      }
      return callback(new Error(`CORS policy: Origin ${origin} not allowed by server`));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
  })
);

// Body parsers
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Static folder for local uploads
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

// General Rate Limiting for API routes
app.use('/api', apiLimiter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    store: 'ADORNE BY HEEBA API',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/store', storeRoutes);
app.use('/api/upload', uploadRoutes);

// Serve frontend build if present (e.g. combined single Render service)
const frontendDist = path.join(__dirname, '../frontend/dist');
if (fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
  app.get('*', (req, res, next) => {
    if (req.originalUrl.startsWith('/api') || req.originalUrl.startsWith('/uploads')) {
      return next();
    }
    res.sendFile(path.join(frontendDist, 'index.html'));
  });
}

// 404 Route handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `API endpoint ${req.originalUrl} not found.`
  });
});

// Centralized Error Handling Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const ensureDefaultAccounts = async () => {
  try {
    const sellerEmail = (process.env.SELLER_EMAIL || 'hibatullahi@gmail.com').toLowerCase().trim();
    const sellerPassword = process.env.SELLER_PASSWORD || 'HeebaJewelry2026';

    let seller = await User.findOne({ email: sellerEmail });
    if (!seller) {
      await User.create({
        name: process.env.SELLER_NAME || 'Heeba (Store Owner)',
        email: sellerEmail,
        password: sellerPassword,
        role: 'seller',
        phone: process.env.SELLER_PHONE || '+2347064226765'
      });
      console.log(`[Init] Ensured sole seller account: ${sellerEmail}`);
    } else if (seller.role !== 'seller') {
      seller.role = 'seller';
      await seller.save();
    }

    const demoCustomerEmail = 'customer@example.com';
    let demoCust = await User.findOne({ email: demoCustomerEmail });
    if (!demoCust) {
      await User.create({
        name: 'Amina Al-Mansoor',
        email: demoCustomerEmail,
        password: 'CustomerPass123!',
        role: 'customer',
        phone: '+234 809 111 2233'
      });
      console.log(`[Init] Ensured demo customer account: ${demoCustomerEmail}`);
    }
  } catch (err) {
    console.warn(`[Init] ensureDefaultAccounts note: ${err.message}`);
  }
};

const startServer = async () => {
  try {
    // Connect before listening so the API never accepts requests without a DB.
    await connectDB();
    await ensureDefaultAccounts();
  } catch (error) {
    console.error(`Failed to start server: ${error.message}`);
    process.exit(1);
  }

  const server = app.listen(PORT, () => {
    console.log(`\n======================================================`);
    console.log(`  ADORNE BY HEEBA — Premium Jewelry Storefront API`);
    console.log(`  Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
    console.log(`  Health Check: http://localhost:${PORT}/api/health`);
    console.log(`======================================================\n`);
  });

  // Graceful shutdown: stop accepting requests, then close DB connections.
  const shutdown = async (signal) => {
    console.log(`\n${signal} received. Shutting down gracefully...`);
    server.close(async () => {
      try {
        await disconnectDB();
      } catch (error) {
        console.error(`Error while closing MongoDB connection: ${error.message}`);
      } finally {
        process.exit(0);
      }
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
};

startServer();

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error(`Unhandled Rejection Error: ${err.message}`);
  // Keep server alive or exit safely
});

export default app;

