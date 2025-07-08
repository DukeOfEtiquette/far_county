import { generateCharacter } from './generateCharacter';
import { classes } from '@src/constants/defaultData';
import * as random from './random';
import * as uuidMod from './uuid';

describe('generateCharacter', () => {
  beforeEach(() => {
    jest
      .spyOn(random, 'roll')
      .mockImplementation((s) => Math.floor(0.5 * s) + 1);
    jest
      .spyOn(uuidMod, 'uuid')
      .mockReturnValue('00000000-0000-0000-0000-000000000000');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('includes custom lore items', () => {
    const lore = ['secret past'];
    const char = generateCharacter(
      'Hero',
      classes[0].name,
      {},
      lore,
      [],
      ['Bow'],
      [],
      'Brawling',
    );
    expect(char?.lore).toContain('secret past');
    expect(char?.inventory).toContain('Bow');
    expect(char?.id).toBe('00000000-0000-0000-0000-000000000000');
    expect(char?.sessions).toBe(0);
    expect(char?.hp).toBe(10);
    expect(char?.wounds).toBe(0);
    expect(char?.damage).toBe(0);
  });
  it('applies class skill bonuses', () => {
    const char = generateCharacter(
      'Hero',
      classes[0].name,
      {},
      [],
      [],
      [],
      [],
      'Brawling',
    );
    const luck = char?.skills.find((s) => s.name === 'Luck');
    expect(luck?.rating).toBe(36);
  });

  it('adds extra improvements', () => {
    const char = generateCharacter(
      'Hero',
      classes[0].name,
      {},
      [],
      [],
      [],
      [
        {
          name: 'Cheat Death',
          description: '',
          state: 'active',
        },
      ],
      'Brawling',
    );
    expect(
      char?.improvements.filter((a) => a.name === 'Cheat Death').length,
    ).toBe(2);
  });

  it('returns null when name is empty', () => {
    const result = generateCharacter(
      '',
      classes[0].name,
      {},
      [],
      [],
      [],
      [],
      'Brawling',
    );
    expect(result).toBeNull();
  });

  it('returns null when class is not found', () => {
    const result = generateCharacter(
      'Hero',
      'MissingClass',
      {},
      [],
      [],
      [],
      [],
      'Brawling',
    );
    expect(result).toBeNull();
  });

  it('applies favored skill bonus for Experienced Adventurer', () => {
    const cls = classes.find((c) => c.name === 'Experienced Adventurer');
    if (!cls) throw new Error('class missing');
    const char = generateCharacter(
      'Hero',
      cls.name,
      {},
      [],
      [],
      [],
      [],
      'Stealth',
    );
    const luck = char?.skills.find((s) => s.name === 'Luck');
    const stealth = char?.skills.find((s) => s.name === 'Stealth');
    const stealthBase = char?.baseStats['Stealth'] ?? 0;
    const luckBase = char?.baseStats['Luck'] ?? 0;
    expect(luck?.rating).toBe(luckBase + 15);
    expect(stealth?.rating).toBe(stealthBase + 5);
  });
});
