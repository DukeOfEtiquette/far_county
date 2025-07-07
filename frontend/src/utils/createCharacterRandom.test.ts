import {
  generateRandomStats,
  generateRandomOptions,
} from './createCharacterRandom';
import { baseSkills } from '@src/constants/defaultData';
import { COMBAT_TOOLS } from '@src/constants/combatTools';
import { RANDOM_NAMES, SUNDRY_OPTIONS } from '@src/constants/randomData';
import { SPELLS } from '@src/constants/spells';
import * as random from './random';

describe('createCharacterRandom utilities', () => {
  it('generates stats deterministically', () => {
    jest.spyOn(random, 'shuffle').mockImplementation((a) => [...a]);
    const result = generateRandomStats();
    expect(result).toEqual({
      [baseSkills[0]]: 60,
      [baseSkills[1]]: 60,
      [baseSkills[2]]: 50,
      [baseSkills[3]]: 50,
      [baseSkills[4]]: 40,
      [baseSkills[5]]: 40,
    });
  });

  it('generates options deterministically', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.5);
    jest.spyOn(random, 'shuffle').mockImplementation((a) => [...a]);
    const { name, inventory, spells } = generateRandomOptions('');
    expect(name).toBe(RANDOM_NAMES[5]);
    const index = Math.floor(0.5 * COMBAT_TOOLS.length);
    expect(inventory).toEqual([
      COMBAT_TOOLS[index],
      { name: SUNDRY_OPTIONS[0], low: false },
      { name: SUNDRY_OPTIONS[1], low: false },
      { name: SUNDRY_OPTIONS[2], low: false },
    ]);
    expect(spells).toEqual([SPELLS[0].name, SPELLS[1].name, SPELLS[2].name]);
  });
});
