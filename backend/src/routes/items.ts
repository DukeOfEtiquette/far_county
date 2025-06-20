import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

export default function itemsRouter(prisma: PrismaClient) {
  const router = Router();

  router.get('/', async (_req, res) => {
    const items = await prisma.item.findMany();
    res.json(items);
  });

  router.post('/', async (req, res) => {
    const item = await prisma.item.create({ data: { name: req.body.name } });
    res.status(201).json(item);
  });

  router.get('/:id', async (req, res) => {
    const id = Number(req.params.id);
    const item = await prisma.item.findUnique({ where: { id } });
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  });

  router.put('/:id', async (req, res) => {
    const id = Number(req.params.id);
    const item = await prisma.item.update({ where: { id }, data: { name: req.body.name } });
    res.json(item);
  });

  router.delete('/:id', async (req, res) => {
    const id = Number(req.params.id);
    await prisma.item.delete({ where: { id } });
    res.status(204).end();
  });

  return router;
}
