import { uuid } from './uuid';

describe('uuid fallback', () => {
  const original = globalThis.crypto.randomUUID;

  beforeEach(() => {
    // @ts-expect-error: force missing API for test
    globalThis.crypto.randomUUID = undefined;
  });

  afterEach(() => {
    globalThis.crypto.randomUUID = original;
  });

  it('generates valid v4 UUID when crypto.randomUUID is unavailable', () => {
    const id = uuid();
    expect(id).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
    );
  });
});

describe('uuid native', () => {
  const original = globalThis.crypto.randomUUID;

  beforeEach(() => {
    globalThis.crypto.randomUUID = jest
      .fn()
      .mockReturnValue('123e4567-e89b-12d3-a456-426614174000');
  });

  afterEach(() => {
    globalThis.crypto.randomUUID = original;
  });

  it('uses crypto.randomUUID when available', () => {
    const id = uuid();
    expect(id).toBe('123e4567-e89b-12d3-a456-426614174000');
  });
});
