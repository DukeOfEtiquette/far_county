import { useMemo } from 'react';

export default function useFilteredList<T extends { name: string }>(
  list: T[],
  search: string,
  asc: boolean,
  match: (item: T, query: string) => boolean,
) {
  return useMemo(() => {
    const query = search.toLowerCase();
    const filtered = list.filter((item) => !query || match(item, query));
    return [...filtered].sort((a, b) =>
      asc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name),
    );
  }, [list, search, asc, match]);
}
