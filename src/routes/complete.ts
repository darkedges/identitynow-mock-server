import { Router, Request, Response } from 'express';
import { 
  mockIdentities, 
  mockAccessProfiles, 
  mockRoles, 
  mockEntitlements, 
  mockEvents, 
  mockIdentityProfiles,
  mockAttributeMappings 
} from '../data/mockData';
import { responseDelayMiddleware } from '../middleware/responseDelay';

export const apiRouter = Router();

// Apply delay middleware to all routes
apiRouter.use(responseDelayMiddleware(100));

// OAuth2 Token endpoint
apiRouter.post('/oauth/token', (req: Request, res: Response): void => {
  const { grant_type, client_id, client_secret } = req.body;
  
  if (grant_type !== 'client_credentials') {
    res.status(400).json({
      error: 'unsupported_grant_type',
      error_description: 'Grant type must be client_credentials'
    });
    return;
  }
  
  if (!client_id || !client_secret) {
    res.status(401).json({
      error: 'invalid_client',
      error_description: 'Invalid client credentials'
    });
    return;
  }
  
  // Mock successful token response
  res.json({
    access_token: 'mock_access_token_' + Date.now(),
    token_type: 'Bearer',
    expires_in: 3600,
    scope: 'read write'
  });
});

// Universal search endpoint
apiRouter.post('/v3/search', (req: Request, res: Response): void => {
  const { query, indices = [], filters, offset = 0, limit = 250 } = req.body;
  let results: any[] = [];
  
  // Search identities
  if (indices.includes('identities') || indices.length === 0) {
    let identityResults = [...mockIdentities];
    if (query) {
      const searchTerm = query.toLowerCase();
      identityResults = identityResults.filter(identity =>
        identity.name.toLowerCase().includes(searchTerm) ||
        identity.displayName?.toLowerCase().includes(searchTerm) ||
        identity.email?.toLowerCase().includes(searchTerm)
      );
    }
    results.push(...identityResults.map(item => ({ ...item, _type: 'identity' })));
  }
  
  // Search access profiles
  if (indices.includes('accessprofiles')) {
    let apResults = [...mockAccessProfiles];
    if (query) {
      const searchTerm = query.toLowerCase();
      apResults = apResults.filter(ap =>
        ap.name.toLowerCase().includes(searchTerm) ||
        ap.description?.toLowerCase().includes(searchTerm)
      );
    }
    results.push(...apResults.map(item => ({ ...item, _type: 'accessprofile' })));
  }
  
  // Search roles
  if (indices.includes('roles')) {
    let roleResults = [...mockRoles];
    if (query) {
      const searchTerm = query.toLowerCase();
      roleResults = roleResults.filter(role =>
        role.name.toLowerCase().includes(searchTerm) ||
        role.description?.toLowerCase().includes(searchTerm)
      );
    }
    results.push(...roleResults.map(item => ({ ...item, _type: 'role' })));
  }
  
  // Search entitlements  
  if (indices.includes('entitlements')) {
    let entitlementResults = [...mockEntitlements];
    if (query) {
      const searchTerm = query.toLowerCase();
      entitlementResults = entitlementResults.filter(ent =>
        ent.name.toLowerCase().includes(searchTerm) ||
        ent.description?.toLowerCase().includes(searchTerm)
      );
    }
    results.push(...entitlementResults.map(item => ({ ...item, _type: 'entitlement' })));
  }
  
  // Apply pagination
  const paginatedResults = results.slice(offset, offset + limit);
  res.json(paginatedResults);
});

// Identity endpoints
apiRouter.get('/v3/identities', (req: Request, res: Response): void => {
  const { offset = 0, limit = 250, filters } = req.query;
  let results = [...mockIdentities];
  
  if (filters && typeof filters === 'string') {
    const filterQuery = filters.toLowerCase();
    results = results.filter(identity =>
      identity.name.toLowerCase().includes(filterQuery) ||
      identity.email?.toLowerCase().includes(filterQuery)
    );
  }
  
  const start = parseInt(offset as string);
  const end = start + parseInt(limit as string);
  const paginatedResults = results.slice(start, end);
  
  res.json(paginatedResults);
});

apiRouter.get('/v3/identities/:id', (req: Request, res: Response): void => {
  const { id } = req.params;
  const identity = mockIdentities.find(i => i.id === id);
  
  if (!identity) {
    res.status(404).json({
      detailCode: 'ENTITY_NOT_FOUND',
      trackingId: 'abc123def456',
      messages: [{
        locale: 'en-US',
        localeOrigin: 'DEFAULT',
        text: `Identity with ID '${id}' not found`
      }]
    });
    return;
  }
  
  res.json(identity);
});

// Access Profile endpoints
apiRouter.get('/v3/access-profiles', (req: Request, res: Response): void => {
  const { offset = 0, limit = 250 } = req.query;
  const start = parseInt(offset as string);
  const end = start + parseInt(limit as string);
  const paginatedResults = mockAccessProfiles.slice(start, end);
  res.json(paginatedResults);
});

apiRouter.get('/v3/access-profiles/:id', (req: Request, res: Response): void => {
  const { id } = req.params;
  const accessProfile = mockAccessProfiles.find(ap => ap.id === id);
  
  if (!accessProfile) {
    res.status(404).json({
      detailCode: 'ENTITY_NOT_FOUND',
      trackingId: 'abc123def456',
      messages: [{
        locale: 'en-US',
        localeOrigin: 'DEFAULT',
        text: `Access Profile with ID '${id}' not found`
      }]
    });
    return;
  }
  
  res.json(accessProfile);
});

// Role endpoints
apiRouter.get('/v3/roles', (req: Request, res: Response): void => {
  const { offset = 0, limit = 250 } = req.query;
  const start = parseInt(offset as string);
  const end = start + parseInt(limit as string);
  const paginatedResults = mockRoles.slice(start, end);
  res.json(paginatedResults);
});

apiRouter.get('/v3/roles/:id', (req: Request, res: Response): void => {
  const { id } = req.params;
  const role = mockRoles.find(r => r.id === id);
  
  if (!role) {
    res.status(404).json({
      detailCode: 'ENTITY_NOT_FOUND',
      trackingId: 'abc123def456',
      messages: [{
        locale: 'en-US',
        localeOrigin: 'DEFAULT',
        text: `Role with ID '${id}' not found`
      }]
    });
    return;
  }
  
  res.json(role);
});

// Entitlement endpoints
apiRouter.get('/v3/entitlements', (req: Request, res: Response): void => {
  const { offset = 0, limit = 250 } = req.query;
  const start = parseInt(offset as string);
  const end = start + parseInt(limit as string);
  const paginatedResults = mockEntitlements.slice(start, end);
  res.json(paginatedResults);
});

apiRouter.get('/v3/entitlements/:id', (req: Request, res: Response): void => {
  const { id } = req.params;
  const entitlement = mockEntitlements.find(e => e.id === id);
  
  if (!entitlement) {
    res.status(404).json({
      detailCode: 'ENTITY_NOT_FOUND',
      trackingId: 'abc123def456',
      messages: [{
        locale: 'en-US',
        localeOrigin: 'DEFAULT',
        text: `Entitlement with ID '${id}' not found`
      }]
    });
    return;
  }
  
  res.json(entitlement);
});

// Event endpoints
apiRouter.get('/v3/historical-identities/:id/events', (req: Request, res: Response): void => {
  const { id } = req.params;
  const { offset = 0, limit = 250, from, to } = req.query;
  
  // Filter events for the specific identity
  let results = mockEvents.filter(event => 
    event.target?.id === id || 
    event.actor?.id === id ||
    event.details?.identityId === id
  );
  
  // Apply date filtering if provided
  if (from || to) {
    const fromDate = from ? new Date(from as string) : new Date(0);
    const toDate = to ? new Date(to as string) : new Date();
    
    results = results.filter(event => {
      const eventDate = new Date(event.created);
      return eventDate >= fromDate && eventDate <= toDate;
    });
  }
  
  // Apply pagination
  const start = parseInt(offset as string);
  const end = start + parseInt(limit as string);
  const paginatedResults = results.slice(start, end);
  
  res.json(paginatedResults);
});

// Identity Profile endpoints
apiRouter.get('/v3/identity-profiles', (req: Request, res: Response): void => {
  const { offset = 0, limit = 250 } = req.query;
  const start = parseInt(offset as string);
  const end = start + parseInt(limit as string);
  const paginatedResults = mockIdentityProfiles.slice(start, end);
  res.json(paginatedResults);
});

apiRouter.get('/v3/identity-profiles/:id', (req: Request, res: Response): void => {
  const { id } = req.params;
  const profile = mockIdentityProfiles.find(p => p.id === id);
  
  if (!profile) {
    res.status(404).json({
      detailCode: 'ENTITY_NOT_FOUND',
      trackingId: 'abc123def456',
      messages: [{
        locale: 'en-US',
        localeOrigin: 'DEFAULT',
        text: `Identity Profile with ID '${id}' not found`
      }]
    });
    return;
  }
  
  res.json(profile);
});

// Custom endpoint for attribute mappings extraction
apiRouter.get('/v3/identity-profiles/:id/attribute-mappings', (req: Request, res: Response): void => {
  const { id } = req.params;
  const profile = mockIdentityProfiles.find(p => p.id === id);
  
  if (!profile) {
    res.status(404).json({
      detailCode: 'ENTITY_NOT_FOUND',
      trackingId: 'abc123def456',
      messages: [{
        locale: 'en-US',
        localeOrigin: 'DEFAULT',
        text: `Identity Profile with ID '${id}' not found`
      }]
    });
    return;
  }
  
  res.json(mockAttributeMappings);
});

// Health check endpoint
apiRouter.get('/health', (req: Request, res: Response): void => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'IdentityNow Mock API',
    version: '1.0.0'
  });
});