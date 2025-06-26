import { validateEnv } from './validateEnv';
import logger from './utils/logger';

describe('validateEnv', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
    jest.clearAllMocks();
  });

  it('does not exit with valid env', () => {
    process.env.PORT = '1234';
    process.env.WHITELISTED_DOMAINS = 'example.com';
    process.env.DATABASE_URL = 'postgres://user:pass@db:5432/db';
    const exitSpy = jest
      .spyOn(process, 'exit')
      .mockImplementation((() => {}) as any);
    validateEnv();
    expect(exitSpy).not.toHaveBeenCalled();
    exitSpy.mockRestore();
  });

  it('exits process on missing variables', () => {
    delete process.env.PORT;
    delete process.env.WHITELISTED_DOMAINS;
    delete process.env.DATABASE_URL;
    const exitSpy = jest
      .spyOn(process, 'exit')
      .mockImplementation((() => {}) as any);
    const errorSpy = jest.spyOn(logger, 'error').mockImplementation();
    validateEnv();
    expect(exitSpy).toHaveBeenCalledWith(1);
    expect(errorSpy).toHaveBeenCalled();
    exitSpy.mockRestore();
    errorSpy.mockRestore();
  });

  it('exits when PORT is not numeric', () => {
    process.env.PORT = 'NaN';
    process.env.WHITELISTED_DOMAINS = 'example.com';
    process.env.DATABASE_URL = 'postgres://user:pass@db:5432/db';
    const exitSpy = jest
      .spyOn(process, 'exit')
      .mockImplementation((() => {}) as any);
    const errorSpy = jest.spyOn(logger, 'error').mockImplementation();
    validateEnv();
    expect(exitSpy).toHaveBeenCalledWith(1);
    expect(errorSpy).toHaveBeenCalled();
    exitSpy.mockRestore();
    errorSpy.mockRestore();
  });

  it('exits when WHITELISTED_DOMAINS is blank', () => {
    process.env.PORT = '1234';
    process.env.WHITELISTED_DOMAINS = '';
    process.env.DATABASE_URL = 'postgres://user:pass@db:5432/db';
    const exitSpy = jest
      .spyOn(process, 'exit')
      .mockImplementation((() => {}) as any);
    const errorSpy = jest.spyOn(logger, 'error').mockImplementation();
    validateEnv();
    expect(exitSpy).toHaveBeenCalledWith(1);
    expect(errorSpy).toHaveBeenCalled();
    exitSpy.mockRestore();
    errorSpy.mockRestore();
  });

  it('exits when DATABASE_URL is blank', () => {
    process.env.PORT = '1234';
    process.env.WHITELISTED_DOMAINS = 'example.com';
    process.env.DATABASE_URL = '';
    const exitSpy = jest
      .spyOn(process, 'exit')
      .mockImplementation((() => {}) as any);
    const errorSpy = jest.spyOn(logger, 'error').mockImplementation();
    validateEnv();
    expect(exitSpy).toHaveBeenCalledWith(1);
    expect(errorSpy).toHaveBeenCalled();
    exitSpy.mockRestore();
    errorSpy.mockRestore();
  });
});
