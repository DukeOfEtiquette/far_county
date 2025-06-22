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
    const exitSpy = jest.spyOn(process, 'exit').mockImplementation(() => {
      throw new Error('exit');
    }) as any;
    const exitSpy = jest.spyOn(process, 'exit').mockImplementation(() => {
      throw new Error('exit');
    }) as any;
    expect(exitSpy).toHaveBeenCalledWith(1);
    exitSpy.mockRestore();
    errorSpy.mockRestore();
  });

  it('exits when WHITELISTED_DOMAINS is missing', () => {
    delete process.env.WHITELISTED_DOMAINS;
    const exitSpy = jest
      .spyOn(process, 'exit')
      .mockImplementation(((code?: number) => {
        throw new Error('exit');
      }) as any);
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => require('./index')).toThrow('exit');
    expect(exitSpy).toHaveBeenCalledWith(1);
    exitSpy.mockRestore();
    errorSpy.mockRestore();
  });
  it('serves Swagger UI docs', async () => {
    const res = await request(app).get('/docs').redirects(1);
    expect(res.status).toBe(200);
    expect(res.text).toContain('Swagger UI');
  });
});
