const express = require('express');
const cors = require('cors');
const path = require('path');
const apiRoutes = require('./routes');
const { rateLimiter } = require('./middlewares/rateLimiter');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Tắt bộ nhớ đệm cho file HTML để mọi cập nhật giao diện hiển thị ngay tức thì
app.use((req, res, next) => {
  if (req.path.endsWith('.html') || req.path === '/' || req.path === '') {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
  }
  next();
});

// Rate Limiter bảo vệ hệ thống chống quá tải / spam khi hàng ngàn sinh viên vào đăng ký
app.use('/api', rateLimiter({ windowMs: 60 * 1000, max: 120 }));

// Static files (Frontend web)
const publicDir = path.resolve(__dirname, '../public');
app.use(express.static(publicDir, { etag: false, maxAge: 0 }));

// Also support legacy /frontend paths if needed
app.use('/frontend', express.static(publicDir, { etag: false, maxAge: 0 }));

// API Routes
app.use('/api', apiRoutes);

// Fallback for non-existent API routes
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'API không tồn tại.' });
});

// Single Page Application: Serve index.html for any unmatched non-API routes
app.get('*', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.sendFile(path.join(publicDir, 'index.html'));
});

module.exports = app;

