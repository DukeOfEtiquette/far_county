import { Character } from '@src/types';
import { SKILLS } from '@src/constants/skills';
import { CHARACTERS_KEY } from '@src/constants/storageKeys';

export const loadCharacters = (): Character[] => {
  const raw = localStorage.getItem(CHARACTERS_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return (parsed as Partial<Character>[]).map((c) => {
      const cls =
        typeof c.class === 'string'
          ? {
              name: c.class,
              skillBonuses: {},
              abilities: [],
              inventory: [],
              spells: [],
              lore: [],
            }
          : (c.class ?? {
              name: '',
              skillBonuses: {},
              abilities: [],
              inventory: [],
              spells: [],
              lore: [],
            });
      return {
        ...c,
        class: cls,
        sessions: typeof c.sessions === 'number' ? c.sessions : 0,
        wounds: typeof c.wounds === 'number' ? c.wounds : 0,
        damage: typeof c.damage === 'number' ? c.damage : 0,
        baseStats: c.baseStats ?? {},
        skills: (c.skills || []).map((s) => ({
          ...s,
          type:
            s.type ?? SKILLS.find((d) => d.name === s.name)?.type ?? 'Saves',
        })),
        abilities: c.abilities ?? [...(cls.abilities || [])],
        inventory: c.inventory ?? [...(cls.inventory || [])],
        spells: c.spells ?? [...(cls.spells || [])],
        lore: c.lore ?? [...(cls.lore || [])],
      } as Character;
    });
  } catch (err) {
    console.error('Failed to parse characters from localStorage:', err);
    localStorage.removeItem(CHARACTERS_KEY);
    return [];
  }
};

export const saveCharacters = (chars: Character[]) => {
  localStorage.setItem(CHARACTERS_KEY, JSON.stringify(chars));
};

export const parseCharacters = (raw: string): Character[] => {
  const parsed = JSON.parse(raw) as unknown;
  if (!Array.isArray(parsed)) throw new Error('Invalid character JSON');
  return (parsed as Partial<Character>[]).map((c) => {
    const cls =
      typeof c.class === 'string'
        ? {
            name: c.class,
            skillBonuses: {},
            abilities: [],
            inventory: [],
            spells: [],
            lore: [],
          }
        : (c.class ?? {
            name: '',
            skillBonuses: {},
            abilities: [],
            inventory: [],
            spells: [],
            lore: [],
          });
    return {
      ...c,
      class: cls,
      sessions: typeof c.sessions === 'number' ? c.sessions : 0,
      wounds: typeof c.wounds === 'number' ? c.wounds : 0,
      damage: typeof c.damage === 'number' ? c.damage : 0,
      baseStats: c.baseStats ?? {},
      skills: (c.skills || []).map((s) => ({
        ...s,
        type: s.type ?? SKILLS.find((d) => d.name === s.name)?.type ?? 'Saves',
      })),
      abilities: c.abilities ?? [...(cls.abilities || [])],
      inventory: c.inventory ?? [...(cls.inventory || [])],
      spells: c.spells ?? [...(cls.spells || [])],
      lore: c.lore ?? [...(cls.lore || [])],
    } as Character;
  });
};

export const exportCharacters = (chars: Character[]) => {
  const data = JSON.stringify(chars, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'farcounty-characters.json';
  a.click();
  URL.revokeObjectURL(url);
};
