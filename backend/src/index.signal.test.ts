import { jest } from '@jest/globals';

let disconnectDb: jest.Mock;

jest.mock('./initDb', () => {
  disconnectDb = jest.fn(() => Promise.resolve());
  return { initDb: jest.fn(), disconnectDb };
});

describe('signal handling', () => {
  beforeEach(() => {
    jest.resetModules();
    disconnectDb = require('./initDb').disconnectDb;
    process.env.PORT = '4000';
    process.env.WHITELISTED_DOMAINS = '127.0.0.1';
    process.env.DATABASE_URL = 'postgres://user:pass@db:5432/db';
  });

  afterEach(() => {
    process.removeAllListeners('SIGINT');
    process.removeAllListeners('SIGTERM');
    delete process.env.PORT;
    delete process.env.WHITELISTED_DOMAINS;
    delete process.env.DATABASE_URL;
    jest.clearAllMocks();
  });

  it('disconnects prisma after the server closes on SIGINT', async () => {
    const index = await import('./index');
    const close = jest.fn((cb?: () => void) => cb && cb());
    index.server = { close } as any;
    process.emit('SIGINT');
    await new Promise(process.nextTick);
    expect(close).toHaveBeenCalled();
    expect(disconnectDb).toHaveBeenCalled();
    expect(close.mock.invocationCallOrder[0]).toBeLessThan(
      disconnectDb.mock.invocationCallOrder[0],
    );
  });

  it('disconnects prisma after the server closes on SIGTERM', async () => {
    const index = await import('./index');
    const close = jest.fn((cb?: () => void) => cb && cb());
    index.server = { close } as any;
    process.emit('SIGTERM');
    await new Promise(process.nextTick);
    expect(close).toHaveBeenCalled();
    expect(disconnectDb).toHaveBeenCalled();
    expect(close.mock.invocationCallOrder[0]).toBeLessThan(
      disconnectDb.mock.invocationCallOrder[0],
    );
  });
});
