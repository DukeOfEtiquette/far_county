import { useQuery } from '@tanstack/react-query';
import { FIVE_MINUTES_MS } from '@src/constants/query';

export interface Item {
  id: number;
  name: string;
}

const fetchItems = async (): Promise<Item[]> => {
  const baseUrl = import.meta.env.VITE_API_BASE_URL || '';
  const res = await fetch(`${baseUrl}/items`);
  if (!res.ok) {
    throw new Error('Failed to fetch items');
  }
  return res.json();
};

export default function useItemsQuery() {
  return useQuery<Item[], Error>({
    queryKey: ['items'],
    queryFn: fetchItems,
    staleTime: FIVE_MINUTES_MS,
    gcTime: FIVE_MINUTES_MS,
  });
}
