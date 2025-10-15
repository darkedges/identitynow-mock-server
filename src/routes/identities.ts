import { Router, Request, Response } from 'express';
import { mockIdentities } from '../data/mockData';
import { responseDelayMiddleware } from '../middleware/responseDelay';

export const identitiesRouter = Router();

// Apply delay middleware to all routes
identitiesRouter.use(responseDelayMiddleware(100));

// Search identities (v3/search endpoint)
identitiesRouter.post('/v3/search', (req: Request, res: Response) => {
  const { query, filters, sort, offset = 0, limit = 250 } = req.body;
  
  let results = [...mockIdentities];
  
  // Apply search query if provided
  if (query) {
    const searchTerm = query.toLowerCase();
    results = results.filter(identity =>
      identity.name.toLowerCase().includes(searchTerm) ||
      identity.displayName?.toLowerCase().includes(searchTerm) ||
      identity.email?.toLowerCase().includes(searchTerm) ||
      identity.firstName?.toLowerCase().includes(searchTerm) ||
      identity.lastName?.toLowerCase().includes(searchTerm)
    );
  }
  
  // Apply filters if provided
  if (filters) {
    Object.entries(filters).forEach(([key, value]) => {
      if (typeof value === 'string') {
        results = results.filter(identity => {
          const fieldValue = (identity as any)[key];
          return fieldValue && fieldValue.toString().toLowerCase().includes(value.toLowerCase());
        });
      }
    });
  }
  
  // Apply pagination
  const paginatedResults = results.slice(offset, offset + limit);
  
  res.json(paginatedResults);
});

// Get identity by ID
identitiesRouter.get('/v3/identities/:id', (req: Request, res: Response): void => {
  const { id } = req.params;
  const identity = mockIdentities.find(i => i.id === id);
  
  if (!identity) {
    res.status(404).json({
      detailCode: 'ENTITY_NOT_FOUND',
      trackingId: 'abc123def456',
      messages: [
        {
          locale: 'en-US',
          localeOrigin: 'DEFAULT',
          text: `Identity with ID '${id}' not found`
        }
      ]
    });
    return;
  }
  
  res.json(identity);
});

// List all identities with pagination
identitiesRouter.get('/v3/identities', (req: Request, res: Response) => {
  const { offset = 0, limit = 250, filters } = req.query;
  
  let results = [...mockIdentities];
  
  // Apply filters if provided
  if (filters && typeof filters === 'string') {
    const filterQuery = filters.toLowerCase();
    results = results.filter(identity =>
      identity.name.toLowerCase().includes(filterQuery) ||
      identity.displayName?.toLowerCase().includes(filterQuery) ||
      identity.email?.toLowerCase().includes(filterQuery)
    );
  }
  
  // Apply pagination
  const start = parseInt(offset as string);
  const end = start + parseInt(limit as string);
  const paginatedResults = results.slice(start, end);
  
  res.json(paginatedResults);
});

// Search identities by name (custom endpoint)
identitiesRouter.get('/v3/identities/search', (req: Request, res: Response): void => {
  const { q, name } = req.query;
  const searchTerm = (q || name || '').toString().toLowerCase();
  
  if (!searchTerm) {
    res.status(400).json({
      detailCode: 'INVALID_REQUEST',
      trackingId: 'abc123def456',
      messages: [
        {
          locale: 'en-US',
          localeOrigin: 'DEFAULT',
          text: 'Search term is required'
        }
      ]
    });
    return;
  }
  
  const results = mockIdentities.filter(identity =>
    identity.name.toLowerCase().includes(searchTerm) ||
    identity.displayName?.toLowerCase().includes(searchTerm) ||
    identity.firstName?.toLowerCase().includes(searchTerm) ||
    identity.lastName?.toLowerCase().includes(searchTerm)
  );
  
  res.json(results);
});