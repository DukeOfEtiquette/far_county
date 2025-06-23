import { useQuery } from '@tanstack/react-query';
import { FIVE_MINUTES_MS } from '../constants/query';

export interface Item {
  id: number;
  name: string;
}

const fetchItems = async (): Promise<Item[]> => {
  const res = await fetch('/items');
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
    cacheTime: FIVE_MINUTES_MS,
  });
}
