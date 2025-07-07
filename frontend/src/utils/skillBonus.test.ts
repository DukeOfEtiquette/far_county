import { skillBonus } from './skillBonus';

describe('skillBonus', () => {
  it('returns the tens digit of the rating', () => {
    expect(skillBonus(76)).toBe(7);
    expect(skillBonus(5)).toBe(0);
  });
});
