import { Skill } from '../types';

export const skillBonus = (rating: number): number => Math.floor(rating / 10);

export const calculateHp = (skills: Skill[], sessions = 0): number => {
  const grit = skills.find((s) => s.name === 'Grit')?.rating ?? 0;
  return 8 + skillBonus(grit) + sessions;
};

export const calculateDodge = (skills: Skill[]): number => {
  const agi = skills.find((s) => s.name === 'Agility')?.rating ?? 0;
  return skillBonus(agi);
};

export const calculateGuard = (skills: Skill[]): number => {
  const brawling = skills.find((s) => s.name === 'Brawling')?.rating ?? 0;
  return skillBonus(brawling);
};

export const calculateSpellPower = (skills: Skill[]): number => {
  const discipline = skills.find((s) => s.name === 'Discipline')?.rating ?? 0;
  return 2 + skillBonus(discipline);
};
