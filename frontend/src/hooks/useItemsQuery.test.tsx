import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import useItemsQuery from './useItemsQuery';

describe('useItemsQuery', () => {
  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider
      client={
        new QueryClient({ defaultOptions: { queries: { retry: false } } })
      }
    >
      {children}
    </QueryClientProvider>
  );

  const originalFetch = globalThis.fetch;
  afterEach(() => {
    globalThis.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  it('returns data on success', async () => {
    (globalThis.fetch as jest.Mock) = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => [{ id: 1, name: 'axe' }],
    });

    const { result } = renderHook(() => useItemsQuery(), { wrapper });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual([{ id: 1, name: 'axe' }]);
  });

  it('handles error state', async () => {
    (globalThis.fetch as jest.Mock) = jest
      .fn()
      .mockResolvedValue({ ok: false });

    const { result } = renderHook(() => useItemsQuery(), { wrapper });
    await waitFor(() => expect(result.current.status).toBe('error'));
  });

  it('prepends base URL from env', async () => {
    const original = process.env.VITE_API_BASE_URL;
    process.env.VITE_API_BASE_URL = 'http://api.test';

    (globalThis.fetch as jest.Mock) = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => [],
    });

    renderHook(() => useItemsQuery(), { wrapper });
    await waitFor(() => expect(globalThis.fetch).toHaveBeenCalled());
    expect(globalThis.fetch).toHaveBeenCalledWith('http://api.test/items');

    process.env.VITE_API_BASE_URL = original;
  });
});
