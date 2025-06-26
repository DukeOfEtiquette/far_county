import { Character } from '../types';
import { SKILLS } from '../constants/skills';
import { CHARACTERS_KEY } from '../constants/storageKeys';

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
    throw err;
  }
};

export const saveCharacters = (chars: Character[]) => {
  localStorage.setItem(CHARACTERS_KEY, JSON.stringify(chars));
};

export const exportCharacters = (chars: Character[]) => {
  const data = JSON.stringify(chars, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'far-county-characters.json';
  link.click();
  URL.revokeObjectURL(url);
};

export const importCharacters = async (
  file: File,
  existing: Character[],
): Promise<Character[]> => {
  const text = await file.text();
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error('Invalid JSON file');
  }
  if (!Array.isArray(parsed)) throw new Error('Invalid JSON file');
  const combined = [...existing, ...(parsed as unknown[])];
  saveCharacters(combined as Character[]);
  const all = loadCharacters();
  return all.slice(existing.length);
};
