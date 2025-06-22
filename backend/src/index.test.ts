import request from 'supertest';

describe('API server', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = {
      ...originalEnv,
      DATABASE_URL: 'postgres://test',
      WHITELISTED_DOMAINS: '127.0.0.1',
    };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it('health endpoint works', async () => {
    const { app } = require('./index');
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
  it('serves Swagger UI docs', async () => {
    const res = await request(app).get('/docs').redirects(1);
    expect(res.status).toBe(200);
    expect(res.text).toContain('Swagger UI');
  });
});
