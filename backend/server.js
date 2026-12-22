const fs = require('fs');
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');
const { seedIfEmpty } = require('./seed/seed');

const authRoutes = require('./routes/authRoutes');
const adminAuthRoutes = require('./routes/adminAuthRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const authorRoutes = require('./routes/authorRoutes');
const { router: bookRoutes } = require('./routes/bookRoutes');
const issueRoutes = require('./routes/issueRoutes');
const studentRoutes = require('./routes/studentRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

const app = express();

const allowedOrigins = [
  'http://localhost:5173',
  ...(process.env.CLIENT_URL
    ? process.env.CLIENT_URL.split(',').map((s) => s.trim()).filter(Boolean)
    : [])
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        allowedOrigins.includes(origin) ||
        /^https:\/\/[a-z0-9-]+\.onrender\.com$/i.test(origin)
      ) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    credentials: true
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded book cover images statically at /bookimg
app.use('/bookimg', express.static(path.join(__dirname, 'uploads', 'bookimg')));

let dbInitPromise = null;
function ensureDBReady() {
  if (!dbInitPromise) {
    dbInitPromise = connectDB()
      .then(() => seedIfEmpty())
      .catch((err) => {
        dbInitPromise = null;
        throw err;
      });
  }
  return dbInitPromise;
}

// Health check & API info
app.get('/api', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Library Management System Backend Running'
  });
});

app.get('/api/health', (req, res) => {
  res.json({ success: true, status: 'ok', message: 'API Working' });
});

// Ensure MongoDB connection & initial seed are ready before handling data routes
app.use('/api', async (req, res, next) => {
  if (req.path === '/health') return next();
  try {
    await ensureDBReady();
    next();
  } catch (err) {
    res.status(503).json({ message: 'Database connecting, please try again shortly' });
  }
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminAuthRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/authors', authorRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/issues', issueRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Serve built React frontend at / so the live URL opens the full web app UI
const publicDir = path.join(__dirname, 'public');
if (fs.existsSync(path.join(publicDir, 'index.html'))) {
  app.use(express.static(publicDir));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/bookimg')) {
      return next();
    }
    return res.sendFile(path.join(publicDir, 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.status(200).json({
      success: true,
      message: 'Library Management System Backend Running'
    });
  });
}

// Global error handler (including multer file validation errors)
app.use((err, req, res, next) => {
  const status = err.status || 400;
  res.status(status).json({ message: err.message || 'Server error' });
});

const PORT = process.env.PORT || 5000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
  ensureDBReady().catch((err) => {
    console.error('MongoDB initialization error:', err.message);
  });
}

module.exports = app;
