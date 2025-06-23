import express from 'express';
import request from 'supertest';
import { validateItemId } from './validateItemId';

describe('validateItemId middleware', () => {
  const createApp = () => {
    const app = express();
    app.get('/:id', validateItemId, (_req, res) => {
      res.json({ id: res.locals.itemId });
    });
    return app;
  };

  it('passes valid id', async () => {
    const app = createApp();
    const res = await request(app).get('/5');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ id: 5 });
  });

  it('rejects invalid id', async () => {
    const app = createApp();
    const res = await request(app).get('/abc');
    expect(res.status).toBe(400);
  });
});
