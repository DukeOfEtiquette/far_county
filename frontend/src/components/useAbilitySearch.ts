import { ABILITIES } from '@src/constants/abilities';
import useFilteredList from '@src/hooks/useFilteredList';

export const useAbilitySearch = (search: string, asc: boolean) =>
  useFilteredList(
    ABILITIES,
    search,
    asc,
    (a, query) =>
      a.name.toLowerCase().includes(query) ||
      a.description.toLowerCase().includes(query) ||
      a.classes.some((c) => c.toLowerCase().startsWith(query)),
  );
