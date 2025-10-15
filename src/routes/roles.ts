import { Router } from 'express';
export const rolesRouter = Router();
rolesRouter.get('/', (req, res) => res.json([]));