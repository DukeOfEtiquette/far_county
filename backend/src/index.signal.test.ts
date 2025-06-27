import { jest } from '@jest/globals';

let logger: typeof import('./utils/logger').default;

let disconnectDb: jest.Mock;

jest.mock('./initDb', () => {
  disconnectDb = jest.fn(() => Promise.resolve());
  return { initDb: jest.fn(), disconnectDb };
});

describe('signal handling', () => {
  beforeEach(() => {
    jest.resetModules();
    disconnectDb = require('./initDb').disconnectDb;
    logger = require('./utils/logger').default;
    process.env.PORT = '4000';
    process.env.WHITELISTED_DOMAINS = '127.0.0.1';
    process.env.DATABASE_URL = 'postgres://user:pass@db:5432/db';
  });

  afterEach(() => {
    process.removeAllListeners('SIGINT');
    process.removeAllListeners('SIGTERM');
    process.removeAllListeners('unhandledRejection');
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

  it('logs the error and closes the server on unhandledRejection', async () => {
    const index = await import('./index');
    const close = jest.fn((cb?: () => void) => cb && cb());
    index.server = { close } as any;
    const error = new Error('oops');
    const errorSpy = jest.spyOn(logger, 'error').mockImplementation(() => {});
    process.emit('unhandledRejection', error, Promise.resolve());
    await new Promise(process.nextTick);
    expect(errorSpy).toHaveBeenCalledWith(error);
    expect(close).toHaveBeenCalled();
    expect(disconnectDb).toHaveBeenCalled();
    expect(close.mock.invocationCallOrder[0]).toBeLessThan(
      disconnectDb.mock.invocationCallOrder[0],
    );
    errorSpy.mockRestore();
  });
});
