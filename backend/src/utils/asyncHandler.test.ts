import { asyncHandler } from './asyncHandler';
import { Request, Response, NextFunction } from 'express';

describe('asyncHandler', () => {
  it('forwards rejected promise errors to next', async () => {
    const error = new Error('boom');
    const handler = jest.fn(() => Promise.reject(error));
    const next = jest.fn();

    const wrapped = asyncHandler(handler);
    // Call the wrapped handler
    await wrapped({} as Request, {} as Response, next as NextFunction);

    expect(next).toHaveBeenCalledWith(error);
  });
});
