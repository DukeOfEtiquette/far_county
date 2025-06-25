import { loadCharacters } from './storage';
import { CHARACTERS_KEY } from '../constants/storageKeys';

describe('storage utilities', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('returns empty array when nothing stored', () => {
    expect(loadCharacters()).toEqual([]);
  });

  it('parses stored characters and fills defaults', () => {
    const raw = [
      {
        id: '1',
        name: 'Hero',
        class: 'Adventurer',
        level: 1,
        skills: [],
        hp: 10,
        wounds: 1,
        damage: 2,
        dodge: 2,
        guard: 1,
      },
    ];
    localStorage.setItem(CHARACTERS_KEY, JSON.stringify(raw));
    const result = loadCharacters();
    expect(result).toHaveLength(1);
    expect(result[0].class).toEqual({
      name: 'Adventurer',
      favoredStatBonuses: {},
      abilities: [],
      inventory: [],
      spells: [],
      lore: [],
    });
    expect(result[0].abilities).toEqual([]);
    expect(result[0].inventory).toEqual([]);
    expect(result[0].spells).toEqual([]);
    expect(result[0].lore).toEqual([]);
    expect(result[0].baseStats).toEqual({});
    expect(result[0].favoredStatBonuses).toEqual({});
    expect(result[0].sessions).toBe(0);
    expect(result[0].wounds).toBe(1);
    expect(result[0].damage).toBe(2);
  });

  it('throws on malformed JSON', () => {
    localStorage.setItem(CHARACTERS_KEY, 'not json');
    expect(() => loadCharacters()).toThrow();
  });
});
