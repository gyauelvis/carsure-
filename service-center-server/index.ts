import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import bodyParser from 'body-parser';

import ServiceRecordRouter from './routes/service-record.route';
import ServiceCenterRouter from './routes/service-center.route';
import DashboardRouter from './routes/dashboard.route';

dotenv.config();
const app = express();

const PORT = process.env.PORT || 5011;

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  console.log('Headers:', req.headers);
  console.log('Body:', req.body);
  next();
});

app.use(cors({
  origin: process.env.APP_URL || ['http://localhost:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }));

app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    port: PORT
  });
});

app.use("/api/service-records", ServiceRecordRouter);
app.use("/api/service-centers", ServiceCenterRouter);
app.use('/api/dashboard', DashboardRouter);

app.use((error: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('❌ Global error handler:', error);
  res.status(500).json({
    error: 'Internal server error',
    message: error.message,
    stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
  });
});

app.use((req, res) => {
  console.log(`❌ 404 - Route not found: ${req.method} ${req.originalUrl}`);
  res.status(404).json({
    error: 'Route not found',
    method: req.method,
    url: req.originalUrl,
    availableRoutes: [
      'GET /health',
      'GET /api/service-records',
      'POST /api/service-records',
      'GET /api/service-centers',
      'POST /api/service-centers',
      'GET /api/dashboard/stats'
    ]
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 CORS enabled for: ${process.env.FRONTEND_URL || 'http://localhost:3000'}`);
  console.log('📋 Available routes:');
  console.log('  - GET /health');
  console.log('  - /api/service-records/*');
  console.log('  - /api/service-centers/*');
  console.log('  - /api/dashboard/*');
});