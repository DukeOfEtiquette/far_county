import { Character } from '../types';
import { SKILLS } from '../constants/skills';

const KEY = 'farcounty-characters';

export const loadCharacters = (): Character[] => {
  const raw = localStorage.getItem(KEY);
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
    throw err;
  }
};

export const saveCharacters = (chars: Character[]) => {
  localStorage.setItem(KEY, JSON.stringify(chars));
};
