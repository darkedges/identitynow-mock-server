import { Router, Request, Response } from 'express';
import { mockAccessProfiles } from '../data/mockData';
import { responseDelayMiddleware } from '../middleware/responseDelay';

export const accessProfilesRouter = Router();

// Apply delay middleware to all routes
accessProfilesRouter.use(responseDelayMiddleware(100));

// List all access profiles
accessProfilesRouter.get('/v3/access-profiles', (req: Request, res: Response) => {
  const { offset = 0, limit = 250, filters } = req.query;
  
  let results = [...mockAccessProfiles];
  
  // Apply filters if provided
  if (filters && typeof filters === 'string') {
    const filterQuery = filters.toLowerCase();
    results = results.filter(ap =>
      ap.name.toLowerCase().includes(filterQuery) ||
      ap.description?.toLowerCase().includes(filterQuery)
    );
  }
  
  // Apply pagination
  const start = parseInt(offset as string);
  const end = start + parseInt(limit as string);
  const paginatedResults = results.slice(start, end);
  
  res.json(paginatedResults);
});

// Get access profile by ID
accessProfilesRouter.get('/v3/access-profiles/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const accessProfile = mockAccessProfiles.find(ap => ap.id === id);
  
  if (!accessProfile) {
    return res.status(404).json({
      detailCode: 'ENTITY_NOT_FOUND',
      trackingId: 'abc123def456',
      messages: [
        {
          locale: 'en-US',
          localeOrigin: 'DEFAULT',
          text: `Access Profile with ID '${id}' not found`
        }
      ]
    });
  }
  
  res.json(accessProfile);
});

// Search access profiles
accessProfilesRouter.post('/v3/search', (req: Request, res: Response) => {
  const { query, indices, filters, offset = 0, limit = 250 } = req.body;
  
  // Only process if searching for access profiles
  if (!indices || !indices.includes('accessprofiles')) {
    return res.json([]);
  }
  
  let results = [...mockAccessProfiles];
  
  // Apply search query if provided
  if (query) {
    const searchTerm = query.toLowerCase();
    results = results.filter(ap =>
      ap.name.toLowerCase().includes(searchTerm) ||
      ap.description?.toLowerCase().includes(searchTerm)
    );
  }
  
  // Apply filters if provided
  if (filters) {
    Object.entries(filters).forEach(([key, value]) => {
      if (typeof value === 'string') {
        results = results.filter(ap => {
          const fieldValue = (ap as any)[key];
          return fieldValue && fieldValue.toString().toLowerCase().includes(value.toLowerCase());
        });
      }
    });
  }
  
  // Apply pagination
  const paginatedResults = results.slice(offset, offset + limit);
  
  res.json(paginatedResults);
});