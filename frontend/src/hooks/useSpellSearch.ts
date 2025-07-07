import { SPELLS } from '@src/constants/spells';
import type { Spell } from '@src/types';
import { useFilteredList } from './useFilteredList';

const matchSpell = (s: Spell, query: string) => {
  if (!query) return true;
  return s.name
    .toLowerCase()
    .split(/[\s/]+/)
    .some((word) => word.startsWith(query));
};

export const useSpellSearch = (search: string, asc: boolean) =>
  useFilteredList(SPELLS, search, asc, matchSpell);
