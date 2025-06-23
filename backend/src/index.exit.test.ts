import { jest } from '@jest/globals';
import express from 'express';
import type { Server } from 'http';
import type { SpyInstance } from 'jest-mock';

jest.mock('./initDb', () => ({
  initDb: jest.fn(),
}));

let initDb: jest.Mock;
let listenSpy: SpyInstance;

describe('server startup failure', () => {
  const originalEnv = process.env.NODE_ENV;

  beforeEach(() => {
    jest.resetModules();
    process.env.NODE_ENV = 'production';
    initDb = require('./initDb').initDb;
    listenSpy = jest
      .spyOn(express.application as any, 'listen')
      .mockImplementation(() => ({}) as unknown as Server);
  });

  afterEach(() => {
    process.env.NODE_ENV = originalEnv;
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
});
