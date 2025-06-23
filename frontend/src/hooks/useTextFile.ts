import { useQuery } from '@tanstack/react-query';
import { FIVE_MINUTES_MS } from '../constants/query';

const fetchText = async (path: string): Promise<string> => {
  const res = await fetch(path);
  if (!res.ok) throw new Error('Failed to fetch file');
  return res.text();
};

export default function useTextFile(path: string) {
  return useQuery<string, Error>({
    queryKey: ['text', path],
    queryFn: () => fetchText(path),
    staleTime: FIVE_MINUTES_MS,
    gcTime: FIVE_MINUTES_MS,
  });
}
