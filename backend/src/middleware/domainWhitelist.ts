import { Request, Response, NextFunction } from 'express';

export function domainWhitelist(allowed: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const forwarded = req.get('X-Forwarded-Host');
    const rawHost = forwarded ?? req.hostname;
    if (!rawHost) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const host = rawHost.toLowerCase().replace(/:\d+$/, '');

    if (allowed.includes(host)) {
      return next();
    }
    res.status(403).json({ message: 'Forbidden' });
  };
}
