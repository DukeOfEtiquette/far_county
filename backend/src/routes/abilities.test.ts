import express from 'express';
import request from 'supertest';
import abilitiesRouter, { abilities } from './abilities';

describe('abilities routes', () => {
  let app: express.Express;
  beforeEach(() => {
    app = express();
    app.use('/abilities', abilitiesRouter);
  });

  it('GET /abilities returns list', async () => {
    const res = await request(app).get('/abilities');
    expect(res.status).toBe(200);
    expect(res.body).toEqual(
      abilities.map(({ classes, ...rest }) => rest),
    );
  });

  it('GET /abilities/:name/classes returns class list', async () => {
    const res = await request(app).get('/abilities/Cheat%20Death/classes');
    expect(res.status).toBe(200);
    expect(res.body).toEqual(['Adventurer']);
  });

  it('GET /abilities/:name/classes 404 for unknown ability', async () => {
    const res = await request(app).get('/abilities/Unknown/classes');
    expect(res.status).toBe(404);
  });
});
