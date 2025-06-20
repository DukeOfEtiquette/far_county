import { generateCharacter } from './generateCharacter';
import { classes } from '../constants/defaultData';

describe('generateCharacter', () => {
  beforeEach(() => {
    jest.spyOn(Math, 'random').mockReturnValue(0.5);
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
      [{ name: 'Bow' }]
    );
    expect(char?.lore).toContain('secret past');
    expect(char?.inventory.some(i => i.name === 'Bow')).toBe(true);
    expect(char?.sessions).toBe(0);
    expect(char?.hp).toBe(8);
    expect(char?.wounds).toBe(0);
    expect(char?.damage).toBe(0);
  });
});
