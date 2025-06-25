import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import useAbilitiesQuery from './useAbilitiesQuery';

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider
    client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}
  >
    {children}
  </QueryClientProvider>
);

describe('useAbilitiesQuery', () => {
  const originalFetch = globalThis.fetch;
  afterEach(() => {
    globalThis.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  it('returns data on success', async () => {
    (globalThis.fetch as jest.Mock) = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => [
        { name: 'Cheat Death', description: '', classes: ['A'] },
      ],
    });

    const { result } = renderHook(() => useAbilitiesQuery(), { wrapper });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual([
      { name: 'Cheat Death', description: '', classes: ['A'] },
    ]);
  });

  it('handles error state', async () => {
    (globalThis.fetch as jest.Mock) = jest
      .fn()
      .mockResolvedValue({ ok: false });

    const { result } = renderHook(() => useAbilitiesQuery(), { wrapper });
    await waitFor(() => expect(result.current.status).toBe('error'));
  });
});
