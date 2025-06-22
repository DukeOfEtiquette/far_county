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

  it('exits when DATABASE_URL is missing', () => {
    delete process.env.DATABASE_URL;
    const exitSpy = jest.spyOn(process, 'exit').mockImplementation(() => {
      throw new Error('exit');
    }) as any;
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => require('./index')).toThrow('exit');
    expect(exitSpy).toHaveBeenCalledWith(1);
    exitSpy.mockRestore();
    errorSpy.mockRestore();
  });

  it('exits when WHITELISTED_DOMAINS is missing', () => {
    delete process.env.WHITELISTED_DOMAINS;
    const exitSpy = jest.spyOn(process, 'exit').mockImplementation(() => {
      throw new Error('exit');
    }) as any;
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => require('./index')).toThrow('exit');
    expect(exitSpy).toHaveBeenCalledWith(1);
    exitSpy.mockRestore();
    errorSpy.mockRestore();
  });
});
