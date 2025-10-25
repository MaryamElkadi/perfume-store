// server.js
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import connectDB from './config/db.js';

// Routes
import productRoutes from './routes/products.js';
import categoryRoutes from './routes/categories.js';
import testRoutes from './routes/test.js';
import collectionRoutes from './routes/collections.js';

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Get directory name
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from assets folder
app.use('/assets', express.static(path.join(__dirname, 'src/assets')));

// Routes - ALL routes should be AFTER app initialization
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/test', testRoutes);
app.use('/api/collections', collectionRoutes); // Moved this line down

// Basic route
app.get('/', (req, res) => {
  res.json({
    message: 'Perfumery API Server is running!',
    endpoints: {
      products: '/api/products',
      categories: '/api/categories',
      collections: '/api/collections',
      test: '/api/test'
    }
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'production' ? {} : err.message
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 API available at http://localhost:${PORT}/api`);
  console.log(`🖼️ Assets served from http://localhost:${PORT}/assets`);
  console.log(`❤️  Health check: http://localhost:${PORT}/api/health`);
});