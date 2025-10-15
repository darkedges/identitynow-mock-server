import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { authRouter } from './routes/auth';
import { identitiesRouter } from './routes/identities';
import { accessProfilesRouter } from './routes/accessProfiles';
import { rolesRouter } from './routes/roles';
import { entitlementsRouter } from './routes/entitlements';
import { identityProfilesRouter } from './routes/identityProfiles';
import { eventsRouter } from './routes/events';
import { searchRouter } from './routes/search';
import { responseDelayMiddleware } from './middleware/responseDelay';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Enable CORS for development
if (process.env.ENABLE_CORS !== 'false') {
  app.use(cors({
    origin: true,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  }));
}

// Add response delay for more realistic behavior
app.use(responseDelayMiddleware());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
  });
});

// API Routes
app.use('/oauth', authRouter);
app.use('/v3/search', searchRouter);
app.use('/v3/identities', identitiesRouter);
app.use('/v2025/access-profiles', accessProfilesRouter);
app.use('/v2025/roles', rolesRouter);
app.use('/beta/entitlements', entitlementsRouter);
app.use('/v3/identity-profiles', identityProfilesRouter);
app.use('/beta/search/events', eventsRouter);

// Root endpoint with API documentation
app.get('/', (req, res) => {
  res.json({
    name: 'Mock IdentityNow API Server',
    version: '1.0.0',
    description: 'Mock API server for SailPoint IdentityNow',
    endpoints: {
      health: 'GET /health',
      auth: 'POST /oauth/token',
      search: 'GET /v3/search',
      identities: 'GET /v3/identities',
      accessProfiles: 'GET /v2025/access-profiles',
      roles: 'GET /v2025/roles',
      entitlements: 'GET /beta/entitlements',
      identityProfiles: 'GET /v3/identity-profiles',
      events: 'GET /beta/search/events',
    },
    documentation: 'See README.md for detailed API documentation',
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Endpoint ${req.originalUrl} not found`,
    timestamp: new Date().toISOString(),
  });
});

// Error handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: err.name || 'Internal Server Error',
    message: err.message || 'Something went wrong',
    timestamp: new Date().toISOString(),
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Mock IdentityNow API Server running on port ${PORT}`);
  console.log(`📖 API documentation available at http://localhost:${PORT}`);
  console.log(`💚 Health check available at http://localhost:${PORT}/health`);
  if (process.env.ENABLE_CORS !== 'false') {
    console.log('🌐 CORS enabled for development');
  }
  if (process.env.RESPONSE_DELAY) {
    console.log(`⏱️  Response delay: ${process.env.RESPONSE_DELAY}ms`);
  }
});

export default app;