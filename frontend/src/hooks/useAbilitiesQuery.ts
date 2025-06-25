import { useQuery } from '@tanstack/react-query';
import { FIVE_MINUTES_MS } from '@src/constants/query';
import type { Ability } from '../types';

export interface AbilityEntry extends Ability {
  classes: string[];
}

const fetchAbilities = async (): Promise<AbilityEntry[]> => {
  const res = await fetch('/abilities');
  if (!res.ok) {
    throw new Error('Failed to fetch abilities');
  }
  return res.json();
};

export default function useAbilitiesQuery() {
  return useQuery<AbilityEntry[], Error>({
    queryKey: ['abilities'],
    queryFn: fetchAbilities,
    staleTime: FIVE_MINUTES_MS,
    gcTime: FIVE_MINUTES_MS,
  });
}
