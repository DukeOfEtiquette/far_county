import {
  loadCharacters,
  parseCharacters,
  exportCharacters,
  normalizeCharacter,
} from './storage';
import type { Character } from '@src/types';
import { CHARACTERS_KEY } from '@src/constants/storageKeys';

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
      notes: [],
    });
    expect(result[0].notes).toEqual([]);
    expect(result[0].abilities).toEqual([]);
    expect(result[0].inventory).toEqual([]);
    expect(result[0].spells).toEqual([]);
    expect(result[0].lore).toEqual([]);
    expect(result[0].sessions).toBe(0);
    expect(result[0].wounds).toBe(1);
    expect(result[0].damage).toBe(2);
    expect(result[0].baseStats).toEqual({});
  });

  it('normalizes partial character data', () => {
    const partial = {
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
    } as unknown as Partial<Character>;

    const result = normalizeCharacter(partial);
    expect(result.class).toEqual({
      name: 'Adventurer',
      skillBonuses: {},
      abilities: [],
      inventory: [],
      spells: [],
      lore: [],
      notes: [],
    });
    expect(result.abilities).toEqual([]);
    expect(result.inventory).toEqual([]);
    expect(result.spells).toEqual([]);
    expect(result.lore).toEqual([]);
    expect(result.notes).toEqual([]);
    expect(result.sessions).toBe(0);
    expect(result.wounds).toBe(1);
    expect(result.damage).toBe(2);
    expect(result.baseStats).toEqual({});
  });

  it('clears invalid data and returns empty array on malformed JSON', () => {
    localStorage.setItem(CHARACTERS_KEY, 'not json');
    expect(loadCharacters()).toEqual([]);
    expect(localStorage.getItem(CHARACTERS_KEY)).toBeNull();
  });

  it('parses characters from raw JSON', () => {
    const raw = '[{"id":"1","name":"Hero"}]';
    const result = parseCharacters(raw);
    expect(result[0].name).toBe('Hero');
  });

  it('renames Marksmanship skill to Shooting', () => {
    const partial = {
      id: '1',
      name: 'Hero',
      skills: [
        {
          name: 'Marksmanship',
          type: 'Combat',
          rating: 50,
          success: false,
          failure: false,
        },
      ],
      hp: 8,
      dodge: 0,
      guard: 0,
    } as unknown as Partial<Character>;

    const result = normalizeCharacter(partial);
    expect(result.skills[0].name).toBe('Shooting');
  });

  it('exports characters to file', () => {
    const anchor = { click: jest.fn() } as unknown as HTMLAnchorElement;
    jest.spyOn(document, 'createElement').mockReturnValue(anchor);
    const urlSpy = jest.fn().mockReturnValue('blob:1');
    const revokeSpy = jest.fn();
    // jsdom does not implement these APIs
    URL.createObjectURL = urlSpy as unknown as typeof URL.createObjectURL;
    URL.revokeObjectURL = revokeSpy as unknown as typeof URL.revokeObjectURL;
    exportCharacters([{ id: '1', name: 'Hero' } as unknown as Character]);
    expect(anchor.download).toBe('farcounty-characters.json');
    expect(anchor.click).toHaveBeenCalled();
    expect(urlSpy).toHaveBeenCalled();
    expect(revokeSpy).toHaveBeenCalledWith('blob:1');
  });
});
