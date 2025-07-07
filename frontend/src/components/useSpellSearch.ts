import { SPELLS } from '@src/constants/spells';
import useFilteredList from '@src/hooks/useFilteredList';

export const useSpellSearch = (search: string, asc: boolean) =>
  useFilteredList(SPELLS, search, asc, (s, query) =>
    s.name
      .toLowerCase()
      .split(/[\s/]+/)
      .some((word) => word.startsWith(query)),
  );
