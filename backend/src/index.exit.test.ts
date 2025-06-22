import { jest } from '@jest/globals';

jest.mock('./initDb', () => ({
  initDb: jest.fn(),
}));

let initDb: jest.Mock;

describe('server startup failure', () => {
  const originalEnv = process.env.NODE_ENV;

  beforeEach(() => {
    jest.resetModules();
    process.env.NODE_ENV = 'production';
    initDb = require('./initDb').initDb;
  });

  afterEach(() => {
    process.env.NODE_ENV = originalEnv;
    jest.clearAllMocks();
  });

  it('exits process when initDb rejects', async () => {
    (initDb as any).mockRejectedValue(new Error('fail'));
    const exitSpy = jest
      .spyOn(process, 'exit')
      .mockImplementation((() => {}) as any);

    await import('./index');
    await new Promise(process.nextTick);

    expect(exitSpy).toHaveBeenCalledWith(1);
    exitSpy.mockRestore();
  });
});
