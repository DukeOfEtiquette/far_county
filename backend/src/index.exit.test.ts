import { jest } from '@jest/globals';
import express from 'express';
import type { Server } from 'http';
import type { SpyInstance } from 'jest-mock';

jest.mock('./initDb', () => ({
  initDb: jest.fn(),
  disconnectDb: jest.fn(() => Promise.resolve()),
}));

let initDb: jest.Mock;
let disconnectDb: jest.Mock;
let listenSpy: SpyInstance;

describe('server startup failure', () => {
  const originalEnv = process.env.NODE_ENV;
  const originalPort = process.env.PORT;

  beforeEach(() => {
    jest.resetModules();
    process.env.NODE_ENV = 'production';
    process.env.PORT = '4000';
    process.env.WHITELISTED_DOMAINS = '127.0.0.1';
    process.env.DATABASE_URL = 'postgres://user:pass@db:5432/db';
    initDb = require('./initDb').initDb;
    disconnectDb = require('./initDb').disconnectDb;
    listenSpy = jest
      .spyOn(express.application as any, 'listen')
      .mockImplementation(() => ({}) as unknown as Server);
  });

  afterEach(() => {
    process.env.NODE_ENV = originalEnv;
    if (originalPort === undefined) {
      delete process.env.PORT;
    } else {
      process.env.PORT = originalPort;
    }
    delete process.env.WHITELISTED_DOMAINS;
    delete process.env.DATABASE_URL;
    process.removeAllListeners('SIGINT');
    process.removeAllListeners('SIGTERM');
    listenSpy.mockRestore();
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
    expect(listenSpy).not.toHaveBeenCalled();
    exitSpy.mockRestore();
  });

  it('disconnects prisma after the server closes on SIGTERM', async () => {
    process.env.NODE_ENV = 'test';
    (initDb as any).mockResolvedValue(undefined);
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
