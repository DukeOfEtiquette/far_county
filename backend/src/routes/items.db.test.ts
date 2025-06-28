import request from 'supertest';
import { app } from '../index';
import { prisma, disconnectDb } from '../initDb';

describe('items routes with real db', () => {
  beforeAll(async () => {
    await prisma.item.deleteMany();
    await prisma.item.create({ data: { name: 'Seed Item' } });
  });

  afterAll(async () => {
    await disconnectDb();
  });

  it('returns seeded item', async () => {
    const res = await request(app).get('/items');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([expect.objectContaining({ name: 'Seed Item' })]);
  });

  it('creates a new item', async () => {
    const res = await request(app).post('/items').send({ name: 'created' });
    expect(res.status).toBe(201);
    expect(res.body).toEqual(expect.objectContaining({ name: 'created' }));
  });
});
