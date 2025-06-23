import { Router } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { prisma } from '../initDb';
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
    const id = parseInt(req.params.id, 10);
    if (!/^\d+$/.test(req.params.id) || Number.isNaN(id)) {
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
    const id = parseInt(req.params.id, 10);
    if (!/^\d+$/.test(req.params.id) || Number.isNaN(id)) {
      return res.status(400).end();
    }
    const existing = await prisma.item.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).end();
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
    const id = parseInt(req.params.id, 10);
    if (!/^\d+$/.test(req.params.id) || Number.isNaN(id)) {
      return res.status(400).end();
    }
    const existing = await prisma.item.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).end();
    }
    await prisma.item.delete({ where: { id } });
    res.status(204).end();
  }),
);

export default router;
