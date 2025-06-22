import { Router, Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const router = Router();

function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>,
) {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const items = await prisma.item.findMany();
    res.json(items);
  }),
);

router.post(
  '/',
  asyncHandler(async (req, res) => {
    const { name } = req.body;
    if (typeof name !== 'string' || !name.trim()) {
      return res.status(400).end();
    }
    const item = await prisma.item.create({ data: { name } });
    res.status(201).json(item);
  }),
);

router.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).end();
    }
    const item = await prisma.item.findUnique({ where: { id } });
    if (!item) return res.status(404).end();
    res.json(item);
  }),
);

router.put(
  '/:id',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).end();
    }
    const { name } = req.body;
    if (typeof name !== 'string' || !name.trim()) {
      return res.status(400).end();
    }
    const item = await prisma.item.update({ where: { id }, data: { name } });
    res.json(item);
  }),
);

router.delete(
  '/:id',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).end();
    }
    await prisma.item.delete({ where: { id } });
    res.status(204).end();
  }),
);

export default router;
