import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { apiRouter } from './routes/complete';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api', apiRouter);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'IdentityNow Mock API Server',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      oauth: '/api/oauth/token',
      search: '/api/v3/search',
      identities: '/api/v3/identities',
      accessProfiles: '/api/v3/access-profiles',
      roles: '/api/v3/roles',
      entitlements: '/api/v3/entitlements',
      identityProfiles: '/api/v3/identity-profiles',
      events: '/api/v3/historical-identities/:id/events'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    detailCode: 'ENDPOINT_NOT_FOUND',
    trackingId: 'abc123def456',
    messages: [{
      locale: 'en-US',
      localeOrigin: 'DEFAULT',
      text: `Endpoint '${req.path}' not found`
    }]
  });
});

// Error handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error:', err);
  res.status(500).json({
    detailCode: 'INTERNAL_SERVER_ERROR',
    trackingId: 'abc123def456',
    messages: [{
      locale: 'en-US',
      localeOrigin: 'DEFAULT',
      text: 'Internal server error'
    }]
  });
});

app.listen(PORT, () => {
  console.log(`🚀 IdentityNow Mock API Server running on port ${PORT}`);
  console.log(`📚 API Documentation: http://localhost:${PORT}/`);
  console.log(`🔍 Health Check: http://localhost:${PORT}/api/health`);
});

export default app;