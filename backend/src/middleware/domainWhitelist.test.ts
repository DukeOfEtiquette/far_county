import express from 'express';
import request from 'supertest';
import { domainWhitelist } from './domainWhitelist';

describe('domainWhitelist middleware', () => {
  const createApp = (domains: string[] = ['allowed.com']) => {
    const allowed = domains.map((d) => d.trim().toLowerCase());
    const app = express();
    app.use(domainWhitelist(allowed));
    app.get('/', (_req, res) => res.send('ok'));
    return app;
  };

  it('allows whitelisted host', async () => {
    const app = createApp();
    const res = await request(app).get('/').set('Host', 'allowed.com');
    expect(res.status).toBe(200);
  });

  it('allows host regardless of case', async () => {
    const app = createApp();
    const res = await request(app).get('/').set('Host', 'ALLOWED.COM');
    expect(res.status).toBe(200);
  });

  it('handles uppercase domains in allowed list', async () => {
    const app = createApp(['ALLOWED.COM']);
    const res = await request(app).get('/').set('Host', 'allowed.com');
    expect(res.status).toBe(200);
  });

  it('handles space padded domains in allowed list', async () => {
    const app = createApp(['  allowed.com  ']);
    const res = await request(app).get('/').set('Host', 'allowed.com');
    expect(res.status).toBe(200);
  });

  it('allows host with port number', async () => {
    const app = createApp();
    const res = await request(app).get('/').set('Host', 'allowed.com:8080');
    expect(res.status).toBe(200);
  });

  it('rejects non-whitelisted host', async () => {
    const app = createApp();
    const res = await request(app).get('/').set('Host', 'bad.com');
    expect(res.status).toBe(403);
    expect(res.body).toEqual({ message: 'Forbidden' });
  });

  it('rejects request without Host header', async () => {
    const app = createApp();
    const res = await request(app).get('/');
    expect(res.status).toBe(403);
    expect(res.body).toEqual({ message: 'Forbidden' });
  });

  it('uses X-Forwarded-Host when provided', async () => {
    const app = createApp();
    const res = await request(app)
      .get('/')
      .set('Host', 'bad.com')
      .set('X-Forwarded-Host', 'allowed.com');
    expect(res.status).toBe(200);
  });

  it('allows X-Forwarded-Host with port number', async () => {
    const app = createApp();
    const res = await request(app)
      .get('/')
      .set('Host', 'bad.com')
      .set('X-Forwarded-Host', 'allowed.com:3000');
    expect(res.status).toBe(200);
  });

  it('rejects when X-Forwarded-Host is not whitelisted', async () => {
    const app = createApp();
    const res = await request(app)
      .get('/')
      .set('Host', 'allowed.com')
      .set('X-Forwarded-Host', 'bad.com');
    expect(res.status).toBe(403);
    expect(res.body).toEqual({ message: 'Forbidden' });
  });

  it('allows X-Forwarded-Host regardless of case', async () => {
    const app = createApp();
    const res = await request(app)
      .get('/')
      .set('Host', 'bad.com')
      .set('X-Forwarded-Host', 'ALLOWED.COM');
    expect(res.status).toBe(200);
  });
});
