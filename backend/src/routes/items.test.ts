interface PrismaMock {
  item: {
    findMany: jest.Mock;
    create: jest.Mock;
    findUnique: jest.Mock;
    update: jest.Mock;
    delete: jest.Mock;
  };
}

let prismaMock: PrismaMock;

jest.mock('../initDb', () => {
  prismaMock = {
    item: {
      findMany: jest.fn(),
      create: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  } as PrismaMock;
  return { prisma: prismaMock };
});

import express from 'express';
import request from 'supertest';
import itemsRouter from './items';
import { errorHandler } from '@src/middleware/errorHandler';
import logger from '@src/utils/logger';

describe('items routes', () => {
  let app: express.Express;

  beforeEach(() => {
    app = express();
    app.use(express.json());
    app.use('/items', itemsRouter);
    app.use(errorHandler);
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
    expect(prismaMock.item.create).toHaveBeenCalledWith({
      data: { name: 'new' },
    });
  });

  it('POST /items returns 400 for invalid name', async () => {
    const res = await request(app).post('/items').send({});
    expect(res.status).toBe(400);
    expect(prismaMock.item.create).not.toHaveBeenCalled();
  });

  it('POST /items rejects whitespace-only name', async () => {
    const res = await request(app).post('/items').send({ name: '   ' });
    expect(res.status).toBe(400);
    expect(prismaMock.item.create).not.toHaveBeenCalled();
  });

  it('POST /items rejects non-string name', async () => {
    const res = await request(app).post('/items').send({ name: 123 });
    expect(res.status).toBe(400);
    expect(prismaMock.item.create).not.toHaveBeenCalled();
  });

  it('POST /items accepts name with surrounding spaces', async () => {
    prismaMock.item.create.mockResolvedValueOnce({ id: 3, name: '  ok  ' });

    const res = await request(app).post('/items').send({ name: '  ok  ' });
    expect(res.status).toBe(201);
    expect(res.body).toEqual({ id: 3, name: '  ok  ' });
    expect(prismaMock.item.create).toHaveBeenCalledWith({
      data: { name: '  ok  ' },
    });
  });

  it('GET /items/:id returns item', async () => {
    prismaMock.item.findUnique.mockResolvedValueOnce({ id: 1, name: 'one' });

    const res = await request(app).get('/items/1');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ id: 1, name: 'one' });
    expect(prismaMock.item.findUnique).toHaveBeenCalledWith({
      where: { id: 1 },
    });
  });

  it('GET /items/:id returns 404 for missing item', async () => {
    prismaMock.item.findUnique.mockResolvedValueOnce(null);

    const res = await request(app).get('/items/99');
    expect(res.status).toBe(404);
  });

  it('GET /items/:id returns 400 for invalid id', async () => {
    const res = await request(app).get('/items/foo');
    expect(res.status).toBe(400);
    expect(prismaMock.item.findUnique).not.toHaveBeenCalled();
  });

  it('GET /items/:id returns 400 for non-integer id', async () => {
    const res = await request(app).get('/items/1.2');
    expect(res.status).toBe(400);
    expect(prismaMock.item.findUnique).not.toHaveBeenCalled();
  });

  it('GET /items/:id returns 400 for decimal id 1.0', async () => {
    const res = await request(app).get('/items/1.0');
    expect(res.status).toBe(400);
    expect(prismaMock.item.findUnique).not.toHaveBeenCalled();
  });

  it('PUT /items/:id updates item', async () => {
    prismaMock.item.findUnique.mockResolvedValueOnce({ id: 1, name: 'old' });
    prismaMock.item.update.mockResolvedValueOnce({ id: 1, name: 'updated' });

    const res = await request(app).put('/items/1').send({ name: 'updated' });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ id: 1, name: 'updated' });
    expect(prismaMock.item.update).toHaveBeenCalledWith({
      where: { id: 1 },
      data: { name: 'updated' },
    });
  });

  it('PUT /items/:id returns 400 for invalid name', async () => {
    prismaMock.item.findUnique.mockResolvedValueOnce({ id: 1, name: 'old' });
    const res = await request(app).put('/items/1').send({ name: '' });
    expect(res.status).toBe(400);
    expect(prismaMock.item.update).not.toHaveBeenCalled();
  });

  it('PUT /items/:id rejects non-string name', async () => {
    prismaMock.item.findUnique.mockResolvedValueOnce({ id: 1, name: 'old' });
    const res = await request(app).put('/items/1').send({ name: 123 });
    expect(res.status).toBe(400);
    expect(prismaMock.item.update).not.toHaveBeenCalled();
  });

  it('PUT /items/:id rejects whitespace-only name', async () => {
    prismaMock.item.findUnique.mockResolvedValueOnce({ id: 1, name: 'old' });
    const res = await request(app).put('/items/1').send({ name: '   ' });
    expect(res.status).toBe(400);
    expect(prismaMock.item.update).not.toHaveBeenCalled();
  });

  it('PUT /items/:id returns 400 for invalid id', async () => {
    const res = await request(app).put('/items/foo').send({ name: 'test' });
    expect(res.status).toBe(400);
    expect(prismaMock.item.update).not.toHaveBeenCalled();
  });

  it('PUT /items/:id returns 400 for non-integer id', async () => {
    const res = await request(app).put('/items/1.5').send({ name: 'test' });
    expect(res.status).toBe(400);
    expect(prismaMock.item.update).not.toHaveBeenCalled();
  });

  it('PUT /items/:id returns 400 for decimal id 1.0', async () => {
    const res = await request(app).put('/items/1.0').send({ name: 'test' });
    expect(res.status).toBe(400);
    expect(prismaMock.item.update).not.toHaveBeenCalled();
  });

  it('PUT /items/:id returns 404 for missing item', async () => {
    prismaMock.item.findUnique.mockResolvedValueOnce(null);

    const res = await request(app).put('/items/2').send({ name: 'none' });
    expect(res.status).toBe(404);
    expect(prismaMock.item.update).not.toHaveBeenCalled();
  });

  it('DELETE /items/:id removes item', async () => {
    prismaMock.item.findUnique.mockResolvedValueOnce({ id: 1, name: 'a' });
    prismaMock.item.delete.mockResolvedValueOnce({});

    const res = await request(app).delete('/items/1');
    expect(res.status).toBe(204);
    expect(prismaMock.item.delete).toHaveBeenCalledWith({ where: { id: 1 } });
  });

  it('DELETE /items/:id returns 400 for invalid id', async () => {
    const res = await request(app).delete('/items/xyz');
    expect(res.status).toBe(400);
    expect(prismaMock.item.delete).not.toHaveBeenCalled();
  });

  it('DELETE /items/:id returns 400 for non-integer id', async () => {
    const res = await request(app).delete('/items/4.5');
    expect(res.status).toBe(400);
    expect(prismaMock.item.delete).not.toHaveBeenCalled();
  });

  it('DELETE /items/:id returns 400 for decimal id 1.0', async () => {
    const res = await request(app).delete('/items/1.0');
    expect(res.status).toBe(400);
    expect(prismaMock.item.delete).not.toHaveBeenCalled();
  });

  it('DELETE /items/:id returns 404 for missing item', async () => {
    prismaMock.item.findUnique.mockResolvedValueOnce(null);

    const res = await request(app).delete('/items/99');
    expect(res.status).toBe(404);
    expect(prismaMock.item.delete).not.toHaveBeenCalled();
  });

  it('GET /items handles prisma error', async () => {
    prismaMock.item.findMany.mockRejectedValueOnce(new Error('db fail'));
    const errorSpy = jest.spyOn(logger, 'error').mockImplementation();

    const res = await request(app).get('/items');

    expect(res.status).toBe(500);
    expect(res.body).toEqual({ message: 'Internal server error' });
    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  it('POST /items handles prisma error', async () => {
    prismaMock.item.create.mockRejectedValueOnce(new Error('db fail'));
    const errorSpy = jest.spyOn(logger, 'error').mockImplementation();

    const res = await request(app).post('/items').send({ name: 'oops' });

    expect(res.status).toBe(500);
    expect(res.body).toEqual({ message: 'Internal server error' });
    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  it('GET /items/:id handles prisma error', async () => {
    prismaMock.item.findUnique.mockRejectedValueOnce(new Error('db fail'));
    const errorSpy = jest.spyOn(logger, 'error').mockImplementation();

    const res = await request(app).get('/items/1');

    expect(res.status).toBe(500);
    expect(res.body).toEqual({ message: 'Internal server error' });
    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  it('PUT /items/:id handles prisma error', async () => {
    prismaMock.item.findUnique.mockResolvedValueOnce({ id: 1, name: 'old' });
    prismaMock.item.update.mockRejectedValueOnce(new Error('db fail'));
    const errorSpy = jest.spyOn(logger, 'error').mockImplementation();

    const res = await request(app).put('/items/1').send({ name: 'new' });

    expect(res.status).toBe(500);
    expect(res.body).toEqual({ message: 'Internal server error' });
    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  it('DELETE /items/:id handles prisma error', async () => {
    prismaMock.item.findUnique.mockResolvedValueOnce({ id: 1, name: 'old' });
    prismaMock.item.delete.mockRejectedValueOnce(new Error('db fail'));
    const errorSpy = jest.spyOn(logger, 'error').mockImplementation();

    const res = await request(app).delete('/items/1');

    expect(res.status).toBe(500);
    expect(res.body).toEqual({ message: 'Internal server error' });
    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
  });
});
