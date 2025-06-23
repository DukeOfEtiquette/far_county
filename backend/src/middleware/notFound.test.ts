import express from 'express';
import request from 'supertest';
import { notFound } from './notFound';

describe('notFound middleware', () => {
  it('returns 404 with json message', async () => {
    const app = express();
    app.use(notFound);

    const res = await request(app).get('/missing');
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ message: 'Not found' });
  });
});
