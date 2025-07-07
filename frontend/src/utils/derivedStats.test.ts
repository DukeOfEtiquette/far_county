import { applyDerivedStats } from './derivedStats';
import { makeCharacter } from '@src/test-utils/makeCharacter';

describe('applyDerivedStats', () => {
  it('calculates hp, dodge, and guard from skills', () => {
    const character = makeCharacter({
      skills: [
        {
          name: 'Grit',
          type: 'Saves',
          rating: 42,
          success: false,
          failure: false,
        },
        {
          name: 'Agility',
          type: 'Saves',
          rating: 36,
          success: false,
          failure: false,
        },
        {
          name: 'Brawling',
          type: 'Combat',
          rating: 18,
          success: false,
          failure: false,
        },
      ],
    });
    const result = applyDerivedStats(character);
    expect(result.hp).toBe(8 + 4 + character.sessions);
    expect(result.dodge).toBe(3);
    expect(result.guard).toBe(1);
  });
});
