import request from 'supertest';
import app from '../src/index';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

beforeAll(async () => {
  await prisma.item.deleteMany();
});

afterAll(async () => {
  await prisma.$disconnect();
});

test('health endpoint', async () => {
  const res = await request(app).get('/health');
  expect(res.status).toBe(200);
  expect(res.body.status).toBe('ok');
});

test('CRUD item', async () => {
  const create = await request(app).post('/items').send({ name: 'example' });
  expect(create.status).toBe(201);
  const id = create.body.id;

  const get = await request(app).get(`/items/${id}`);
  expect(get.status).toBe(200);
  expect(get.body.name).toBe('example');

  const update = await request(app).put(`/items/${id}`).send({ name: 'changed' });
  expect(update.status).toBe(200);

  const del = await request(app).delete(`/items/${id}`);
  expect(del.status).toBe(204);
});
