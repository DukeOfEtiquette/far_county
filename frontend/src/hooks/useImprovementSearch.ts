import { IMPROVEMENTS } from '@src/constants/improvements';
import type { ImprovementInfo } from '@src/types';
import { useFilteredList } from './useFilteredList';

const matchImprovement = (a: ImprovementInfo, query: string) => {
  if (!query) return true;
  return (
    a.name.toLowerCase().includes(query) ||
    a.description.toLowerCase().includes(query) ||
    a.classes.some((c) => c.toLowerCase().startsWith(query))
  );
};

export const useImprovementSearch = (search: string, asc: boolean) =>
  useFilteredList(IMPROVEMENTS, search, asc, matchImprovement);
