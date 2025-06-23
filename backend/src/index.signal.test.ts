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
  });

  afterEach(() => {
    process.removeAllListeners('SIGINT');
    process.removeAllListeners('SIGTERM');
    jest.clearAllMocks();
  });

  it('disconnects prisma and closes server on SIGINT', async () => {
    const index = await import('./index');
    const close = jest.fn((cb?: () => void) => cb && cb());
    index.server = { close } as any;
    process.emit('SIGINT');
    expect(close).toHaveBeenCalled();
    expect(disconnectDb).toHaveBeenCalled();
  });

  it('disconnects prisma and closes server on SIGTERM', async () => {
    const index = await import('./index');
    const close = jest.fn((cb?: () => void) => cb && cb());
    index.server = { close } as any;
    process.emit('SIGTERM');
    expect(close).toHaveBeenCalled();
    expect(disconnectDb).toHaveBeenCalled();
  });
});
