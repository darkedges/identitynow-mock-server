import { Router, Request, Response } from 'express';
import { TokenResponse } from '../types/identitynow';

export const authRouter = Router();

authRouter.post('/token', (req: Request, res: Response) => {
  const { grant_type, client_id, client_secret } = req.body;

  // Basic validation
  if (!grant_type || !client_id || !client_secret) {
    return res.status(400).json({
      error: 'invalid_request',
      error_description: 'Missing required parameters'
    });
  }

  if (grant_type !== 'client_credentials') {
    return res.status(400).json({
      error: 'unsupported_grant_type',
      error_description: 'Only client_credentials grant type is supported'
    });
  }

  // Mock token response
  const tokenResponse: TokenResponse = {
    access_token: 'mock_access_token_' + Date.now(),
    token_type: 'Bearer',
    expires_in: 3600,
    scope: 'read write'
  };

  res.json(tokenResponse);
});