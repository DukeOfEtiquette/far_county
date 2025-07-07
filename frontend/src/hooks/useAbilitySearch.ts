import { ABILITIES } from '@src/constants/abilities';
import type { AbilityInfo } from '@src/types';
import { useFilteredList } from './useFilteredList';

const matchAbility = (a: AbilityInfo, query: string) => {
  if (!query) return true;
  return (
    a.name.toLowerCase().includes(query) ||
    a.description.toLowerCase().includes(query) ||
    a.classes.some((c) => c.toLowerCase().startsWith(query))
  );
};

export const useAbilitySearch = (search: string, asc: boolean) =>
  useFilteredList(ABILITIES, search, asc, matchAbility);
