import { Request, Response, NextFunction } from 'express';

const domains = (process.env.WHITELISTED_DOMAINS || '').split(',').filter(Boolean);

export default function domainWhitelist(req: Request, res: Response, next: NextFunction) {
  if (!domains.length || domains.includes(req.hostname)) {
    return next();
  }
  res.status(403).json({ error: 'Forbidden' });
}
