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
    const char = generateCharacter('Hero', classes[0].name, {}, lore, ['Bow']);
    expect(char?.lore).toContain('secret past');
    expect(char?.inventory).toContain('Bow');
    expect(char?.sessions).toBe(0);
    expect(char?.hp).toBe(8);
    expect(char?.wounds).toBe(0);
    expect(char?.damage).toBe(0);
  });

  it('assigns skill types', () => {
    const char = generateCharacter('Hero', classes[0].name, {}, [], []);
    const grit = char?.skills.find(s => s.name === 'Grit');
    expect(grit?.type).toBe('save');
  });
});
