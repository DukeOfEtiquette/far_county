import { Skill } from '../types';

export const skillBonus = (rating: number): number => Math.floor(rating / 10);

import type { Improvement } from '../types';

export const calculateHp = (
  skills: Skill[],
  sessions = 0,
  improvements: Improvement[] = [],
): number => {
  const grit = skills.find((s) => s.name === 'Grit')?.rating ?? 0;
  const base = 8 + skillBonus(grit) + sessions;
  const bonus = improvements.filter((i) => i.name === 'Resilience').length;
  return Math.min(30, base + bonus);
};

export const calculateDodge = (skills: Skill[]): number => {
  const agi = skills.find((s) => s.name === 'Agility')?.rating ?? 0;
  return skillBonus(agi);
};

export const calculateGuard = (skills: Skill[]): number => {
  const brawling = skills.find((s) => s.name === 'Brawling')?.rating ?? 0;
  return skillBonus(brawling);
};
