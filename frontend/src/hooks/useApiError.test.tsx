import { renderHook } from '@testing-library/react';
import useApiError from './useApiError';
import { toast } from 'react-toastify';

jest.mock('react-toastify', () => ({
  toast: { error: jest.fn() },
}));

describe('useApiError', () => {
  let errorSpy: jest.SpyInstance;

  beforeEach(() => {
    errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    (toast.error as jest.Mock).mockClear();
  });

  afterEach(() => {
    errorSpy.mockRestore();
  });

  it('displays a toast and logs the error', () => {
    const err = new Error('oops');
    const message = 'Something went wrong';
    renderHook(() => useApiError(err, message));
    expect(toast.error).toHaveBeenCalledWith(message);
    expect(errorSpy).toHaveBeenCalledWith(err);
  });
});
