import { Skill, Improvement } from '../types';

export const skillBonus = (rating: number): number => Math.floor(rating / 10);

export const calculateHp = (
  skills: Skill[],
  improvements: Improvement[] = [],
  sessions = 0,
): number => {
  const grit = skills.find((s) => s.name === 'Grit')?.rating ?? 0;
  const resilience = improvements.filter((i) => i.name === 'Resilience').length;
  return Math.min(30, 8 + skillBonus(grit) + sessions + resilience);
};

export const calculateDodge = (skills: Skill[]): number => {
  const agi = skills.find((s) => s.name === 'Agility')?.rating ?? 0;
  return skillBonus(agi);
};

export const calculateGuard = (skills: Skill[]): number => {
  const brawling = skills.find((s) => s.name === 'Brawling')?.rating ?? 0;
  return skillBonus(brawling);
};
