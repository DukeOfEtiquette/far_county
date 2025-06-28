import { useQuery } from '@tanstack/react-query';
import { FIVE_MINUTES_MS } from '@src/constants/query';

export interface Item {
  id: number;
  name: string;
}

const fetchItems = async (baseUrl: string): Promise<Item[]> => {
  const res = await fetch(`${baseUrl}/items`);
  if (!res.ok) {
    throw new Error('Failed to fetch items');
  }
  return res.json();
};

export default function useItemsQuery(baseUrl?: string) {
  const base = baseUrl ?? process.env.VITE_API_BASE_URL ?? '';
  return useQuery<Item[], Error>({
    queryKey: ['items'],
    queryFn: () => fetchItems(base),
    staleTime: FIVE_MINUTES_MS,
    gcTime: FIVE_MINUTES_MS,
  });
}
