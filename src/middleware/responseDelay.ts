import { Request, Response, NextFunction } from 'express';

export const responseDelayMiddleware = (defaultDelay: number = 100) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const delay = parseInt(process.env.RESPONSE_DELAY || defaultDelay.toString(), 10);
    
    if (delay > 0) {
      setTimeout(() => {
        next();
      }, delay);
    } else {
      next();
    }
  };
};