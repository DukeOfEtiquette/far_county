import { useMemo } from 'react';
import { ABILITIES } from '@src/constants/abilities';

export const useAbilitySearch = (search: string, asc: boolean) =>
  useMemo(() => {
    const query = search.toLowerCase();
    const filtered = ABILITIES.filter((a) => {
      if (!query) return true;
      return (
        a.name.toLowerCase().includes(query) ||
        a.description.toLowerCase().includes(query) ||
        a.classes.some((c) => c.toLowerCase().startsWith(query))
      );
    });
    return [...filtered].sort((a, b) =>
      asc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name),
    );
  }, [search, asc]);
