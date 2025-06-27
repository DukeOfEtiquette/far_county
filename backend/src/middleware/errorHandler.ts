import { Request, Response, NextFunction } from 'express';
import logger from '@src/utils/logger';

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  logger.error(err);
  void _next;
  res.status(500).json({ message: 'Internal server error' });
}
