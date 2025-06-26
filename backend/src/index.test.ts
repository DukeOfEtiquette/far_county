import request from 'supertest';

let app: import('express').Application;

describe('API server', () => {
  beforeEach(async () => {
    jest.resetModules();
    process.env.PORT = '4000';
    process.env.WHITELISTED_DOMAINS = '127.0.0.1';
    process.env.DATABASE_URL = 'postgres://user:pass@db:5432/db';
    const mod = await import('./index');
    app = mod.app;
  });

  afterEach(() => {
    jest.resetModules();
  });

  it('health endpoint works', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  it('sets security and CORS headers', async () => {
    const res = await request(app).get('/health');
    expect(res.headers['x-dns-prefetch-control']).toBe('off');
    expect(res.headers['access-control-allow-origin']).toBe('*');
  });
  it('serves Swagger UI docs', async () => {
    const res = await request(app).get('/docs').redirects(1);
    expect(res.status).toBe(200);
    expect(res.text).toContain('Swagger UI');
  });

  it('returns 404 for unmatched routes', async () => {
    const res = await request(app).get('/nope');
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ message: 'Not found' });
  });

  it('rejects requests from non-whitelisted domains', async () => {
    jest.resetModules();
    process.env.WHITELISTED_DOMAINS = 'allowed.com';
    const { app: restrictedApp } = await import('./index');
    const res = await request(restrictedApp)
      .get('/health')
      .set('Host', 'bad.com');
    expect(res.status).toBe(403);
    delete process.env.WHITELISTED_DOMAINS;
    jest.resetModules();
  });
});
