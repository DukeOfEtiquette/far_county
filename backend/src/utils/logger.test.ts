import { jest } from '@jest/globals';

describe('logger', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it('creates a pino logger with LOG_LEVEL', async () => {
    process.env.LOG_LEVEL = 'debug';
    const { default: logger } = await import('./logger');
    expect(logger.constructor.name).toBe('Pino');
    expect(logger.level).toBe('debug');
  });
});
