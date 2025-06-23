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

  it('disconnects prisma on SIGINT', async () => {
    await import('./index');
    process.emit('SIGINT');
    expect(disconnectDb).toHaveBeenCalled();
  });

  it('disconnects prisma on SIGTERM', async () => {
    await import('./index');
    process.emit('SIGTERM');
    expect(disconnectDb).toHaveBeenCalled();
  });
});
