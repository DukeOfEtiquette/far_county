import { Request, Response, NextFunction } from 'express';

export function domainWhitelist(allowed: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const host = req.hostname;
    if (allowed.includes(host)) {
      return next();
    }
    res.status(403).json({ message: 'Forbidden' });
  };
}
