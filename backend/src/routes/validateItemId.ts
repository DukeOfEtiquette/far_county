import { Request, Response, NextFunction } from 'express';

export function validateItemId(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const id = parseInt(req.params.id, 10);
  if (!/^\d+$/.test(req.params.id) || Number.isNaN(id)) {
    return res.status(400).end();
  }
  res.locals.itemId = id;
  next();
}
