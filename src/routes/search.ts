import { Router, Request, Response } from 'express';
import { mockIdentities } from '../data/identities';

export const searchRouter = Router();

searchRouter.get('/', (req: Request, res: Response) => {
  const { indices, query, sort, filters } = req.query;
  
  // Handle different search types based on indices
  if (indices === 'identities') {
    let results = [...mockIdentities];
    
    // Apply query filter
    if (query && typeof query === 'string') {
      const searchTerm = query.toLowerCase();
      results = results.filter(identity => 
        identity.name.toLowerCase().includes(searchTerm) ||
        identity.displayName?.toLowerCase().includes(searchTerm) ||
        identity.email.toLowerCase().includes(searchTerm) ||
        identity.alias.toLowerCase().includes(searchTerm)
      );
    }
    
    // Apply additional filters
    if (filters && typeof filters === 'string') {
      // Simple filter parsing for demonstration
      if (filters.includes('inactive eq false')) {
        results = results.filter(identity => !identity.inactive);
      }
    }
    
    res.json(results);
    return;
  }
  
  // Default response for unsupported indices
  res.status(400).json({
    error: 'Bad Request',
    message: 'Supported indices: identities'
  });
});