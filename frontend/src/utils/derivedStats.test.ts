import {
  skillBonus,
  calculateHp,
  calculateDodge,
  calculateGuard,
  calculateSpellPower,
} from './derivedStats';
import type { Skill } from '../types';

describe('skill bonus utilities', () => {
  it('calculates skill bonus from rating', () => {
    expect(skillBonus(76)).toBe(7);
    expect(skillBonus(5)).toBe(0);
    expect(skillBonus(100)).toBe(10);
  });

  const makeSkills = (
    overrides: Partial<Record<string, number>> = {},
  ): Skill[] => {
    const names = ['Grit', 'Agility', 'Brawling', 'Discipline'] as const;
    return names.map((n) => ({
      name: n,
      type: 'Saves',
      rating: overrides[n] ?? 20,
      success: false,
      failure: false,
    }));
  };

  it('calculates hp using grit bonus and sessions', () => {
    const skills = makeSkills({ Grit: 43 });
    expect(calculateHp(skills, 3)).toBe(8 + 4 + 3);
  });

  it('calculates dodge using agility bonus', () => {
    const skills = makeSkills({ Agility: 55 });
    expect(calculateDodge(skills)).toBe(5);
  });

  it('calculates guard using brawling bonus', () => {
    const skills = makeSkills({ Brawling: 29 });
    expect(calculateGuard(skills)).toBe(2);
  });

  it('calculates spell power using discipline bonus', () => {
    const skills = makeSkills({ Discipline: 69 });
    expect(calculateSpellPower(skills)).toBe(8);
  });
});
