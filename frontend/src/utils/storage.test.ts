import {
  loadCharacters,
  exportCharacters,
  importCharacters,
  saveCharacters,
} from './storage';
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
      skillBonuses: {},
      abilities: [],
      inventory: [],
      spells: [],
      lore: [],
    });
    expect(result[0].abilities).toEqual([]);
    expect(result[0].inventory).toEqual([]);
    expect(result[0].spells).toEqual([]);
    expect(result[0].lore).toEqual([]);
    expect(result[0].sessions).toBe(0);
    expect(result[0].wounds).toBe(1);
    expect(result[0].damage).toBe(2);
    expect(result[0].baseStats).toEqual({});
  });

  it('throws on malformed JSON', () => {
    localStorage.setItem(CHARACTERS_KEY, 'not json');
    expect(() => loadCharacters()).toThrow();
  });

  it('triggers file download when exporting', () => {
    const spyEl = jest.spyOn(document, 'createElement');
    const urlObj = URL as unknown as {
      createObjectURL: jest.Mock;
      revokeObjectURL: jest.Mock;
    };
    urlObj.createObjectURL = jest.fn(() => 'blob:1');
    urlObj.revokeObjectURL = jest.fn();
    exportCharacters([]);
    expect(spyEl).toHaveBeenCalledWith('a');
    expect(urlObj.createObjectURL).toHaveBeenCalled();
    expect(urlObj.revokeObjectURL).toHaveBeenCalled();
  });

  it('imports characters from file and merges with existing', async () => {
    saveCharacters([]);
    const file = {
      text: () => Promise.resolve('[{"id":"x","name":"Bob"}]'),
    } as File;
    const result = await importCharacters(file, []);
    expect(result[0].name).toBe('Bob');
  });
});
