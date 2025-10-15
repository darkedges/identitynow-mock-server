import { Router } from 'express';
export const entitlementsRouter = Router();
entitlementsRouter.get('/', (req, res) => res.json([]));