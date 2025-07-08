import {
  skillBonus,
  calculateHp,
  calculateDodge,
  calculateGuard,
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
    const names = ['Grit', 'Agility', 'Brawling'] as const;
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
    expect(calculateHp(skills, [], 3)).toBe(8 + 4 + 3);
  });

  it('applies Resilience improvements', () => {
    const skills = makeSkills({ Grit: 20 });
    const imps = [
      { name: 'Resilience', description: '', category: 'permanent' as const },
      { name: 'Resilience', description: '', category: 'permanent' as const },
    ];
    expect(calculateHp(skills, imps, 0)).toBe(8 + 2 + 2);
  });

  it('calculates dodge using agility bonus', () => {
    const skills = makeSkills({ Agility: 55 });
    expect(calculateDodge(skills)).toBe(5);
  });

  it('calculates guard using brawling bonus', () => {
    const skills = makeSkills({ Brawling: 29 });
    expect(calculateGuard(skills)).toBe(2);
  });
});
