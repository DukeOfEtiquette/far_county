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
  const originalEnv = { ...import.meta.env };
  afterEach(() => {
    globalThis.fetch = originalFetch;
    (
      import.meta as unknown as {
        env: Record<string, unknown>;
      }
    ).env = originalEnv;
    jest.restoreAllMocks();
  });

  it('returns data on success', async () => {
    (
      import.meta as unknown as {
        env: Record<string, unknown>;
      }
    ).env = {
      ...originalEnv,
      VITE_API_BASE_URL: 'https://example.com',
    };
    (globalThis.fetch as jest.Mock) = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => [{ id: 1, name: 'axe' }],
    });

    const { result } = renderHook(() => useItemsQuery(), { wrapper });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual([{ id: 1, name: 'axe' }]);
    expect(globalThis.fetch).toHaveBeenCalledWith('https://example.com/items');
  });

  it('handles error state', async () => {
    (
      import.meta as unknown as {
        env: Record<string, unknown>;
      }
    ).env = {
      ...originalEnv,
      VITE_API_BASE_URL: 'https://example.com',
    };
    (globalThis.fetch as jest.Mock) = jest
      .fn()
      .mockResolvedValue({ ok: false });

    const { result } = renderHook(() => useItemsQuery(), { wrapper });
    await waitFor(() => expect(result.current.status).toBe('error'));
    expect(globalThis.fetch).toHaveBeenCalledWith('https://example.com/items');
  });
});
