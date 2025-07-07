import { Router } from 'express';
import { asyncHandler } from '@src/utils/asyncHandler';
import { prisma } from '@src/initDb';
import { validateItemId } from './validateItemId';
import { z } from 'zod';

const schema = z.object({
  name: z.string().refine((v) => v.trim().length > 0),
});
const router = Router();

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
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).end();
    }
    const { name } = result.data;
    const item = await prisma.item.create({ data: { name } });
    res.status(201).json(item);
  }),
);

router.get(
  '/:id',
  validateItemId,
  asyncHandler(async (_req, res) => {
    const id = res.locals.itemId as number;
    const item = await prisma.item.findUnique({ where: { id } });
    if (!item) return res.status(404).end();
    res.json(item);
  }),
);

router.put(
  '/:id',
  validateItemId,
  asyncHandler(async (req, res) => {
    const id = res.locals.itemId as number;
    const existing = await prisma.item.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).end();
    }
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).end();
    }
    const { name } = result.data;
    const item = await prisma.item.update({ where: { id }, data: { name } });
    res.json(item);
  }),
);

router.delete(
  '/:id',
  validateItemId,
  asyncHandler(async (_req, res) => {
    const id = res.locals.itemId as number;
    const existing = await prisma.item.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).end();
    }
    await prisma.item.delete({ where: { id } });
    res.status(204).end();
  }),
);

export default router;
