import { loadCharacters } from './storage';

describe('storage utilities', () => {
  beforeEach(() => {
    localStorage.clear();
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
    localStorage.setItem('farcounty-characters', JSON.stringify(raw));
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
  });

  it('throws on malformed JSON', () => {
    localStorage.setItem('farcounty-characters', 'not json');
    expect(() => loadCharacters()).toThrow();
  });
});
