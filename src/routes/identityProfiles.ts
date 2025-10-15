import { Router } from 'express';
export const identityProfilesRouter = Router();
identityProfilesRouter.get('/', (req, res) => res.json([]));