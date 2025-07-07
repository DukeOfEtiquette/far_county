import { useMemo } from 'react';
import { SPELLS } from '@src/constants/spells';

export const useSpellSearch = (search: string, asc: boolean) =>
  useMemo(() => {
    const query = search.toLowerCase();
    const filtered = SPELLS.filter((s) => {
      if (!query) return true;
      return s.name
        .toLowerCase()
        .split(/[\s/]+/)
        .some((word) => word.startsWith(query));
    });
    return [...filtered].sort((a, b) =>
      asc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name),
    );
  }, [search, asc]);
