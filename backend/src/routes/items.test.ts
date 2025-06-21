let prismaMock: any;

jest.mock('@prisma/client', () => {
  prismaMock = {
    item: {
      findMany: jest.fn(),
      create: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  };
  return { PrismaClient: jest.fn(() => prismaMock) };
});

import express from 'express';
import request from 'supertest';
import itemsRouter from './items';
import { PrismaClient } from '@prisma/client';

describe('items routes', () => {
  let app: express.Express;

  beforeEach(() => {
    app = express();
    app.use(express.json());
    app.use('/items', itemsRouter);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('GET /items returns list', async () => {
    prismaMock.item.findMany.mockResolvedValueOnce([{ id: 1, name: 'test' }]);

    const res = await request(app).get('/items');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([{ id: 1, name: 'test' }]);
    expect(prismaMock.item.findMany).toHaveBeenCalled();
  });

  it('POST /items creates item', async () => {
    prismaMock.item.create.mockResolvedValueOnce({ id: 2, name: 'new' });

    const res = await request(app).post('/items').send({ name: 'new' });
    expect(res.status).toBe(201);
    expect(res.body).toEqual({ id: 2, name: 'new' });
    expect(prismaMock.item.create).toHaveBeenCalledWith({ data: { name: 'new' } });
  });

  it('GET /items/:id returns item', async () => {
    prismaMock.item.findUnique.mockResolvedValueOnce({ id: 1, name: 'one' });

    const res = await request(app).get('/items/1');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ id: 1, name: 'one' });
    expect(prismaMock.item.findUnique).toHaveBeenCalledWith({ where: { id: 1 } });
  });

  it('GET /items/:id returns 404 for missing item', async () => {
    prismaMock.item.findUnique.mockResolvedValueOnce(null);

    const res = await request(app).get('/items/99');
    expect(res.status).toBe(404);
  });

  it('PUT /items/:id updates item', async () => {
    prismaMock.item.update.mockResolvedValueOnce({ id: 1, name: 'updated' });

    const res = await request(app).put('/items/1').send({ name: 'updated' });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ id: 1, name: 'updated' });
    expect(prismaMock.item.update).toHaveBeenCalledWith({ where: { id: 1 }, data: { name: 'updated' } });
  });

  it('DELETE /items/:id removes item', async () => {
    prismaMock.item.delete.mockResolvedValueOnce({});

    const res = await request(app).delete('/items/1');
    expect(res.status).toBe(204);
    expect(prismaMock.item.delete).toHaveBeenCalledWith({ where: { id: 1 } });
  });
});
