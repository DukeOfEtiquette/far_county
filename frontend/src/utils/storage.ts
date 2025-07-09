import { Character } from '@src/types';
import { SKILLS } from '@src/constants/skills';
import { calculateSpellPower } from './derivedStats';
import { CHARACTERS_KEY } from '@src/constants/storageKeys';

export const normalizeCharacter = (c: Partial<Character>): Character => {
  const cls =
    typeof c.class === 'string'
      ? {
          name: c.class,
          skillBonuses: {},
          improvements: [],
          inventory: [],
          spells: [],
          lore: [],
        }
      : (c.class ?? {
          name: '',
          skillBonuses: {},
          improvements: [],
          inventory: [],
          spells: [],
          lore: [],
        });

  const skills = (c.skills || []).map((s) => {
    const name = s.name === 'Marksmanship' ? 'Shooting' : s.name;
    return {
      ...s,
      name,
      type: s.type ?? SKILLS.find((d) => d.name === name)?.type ?? 'Saves',
    };
  });

  return {
    ...c,
    class: cls,
    sessions: typeof c.sessions === 'number' ? c.sessions : 0,
    wounds: typeof c.wounds === 'number' ? c.wounds : 0,
    damage: typeof c.damage === 'number' ? c.damage : 0,
    baseStats: Object.fromEntries(
      Object.entries(c.baseStats ?? {}).map(([k, v]) => [
        k === 'Marksmanship' ? 'Shooting' : k,
        v,
      ]),
    ),
    skills: (c.skills || []).map((s) => {
      const name = s.name === 'Marksmanship' ? 'Shooting' : s.name;
      return {
        ...s,
        name,
        type: s.type ?? SKILLS.find((d) => d.name === name)?.type ?? 'Saves',
      };
    }),
    improvements: c.improvements ?? [...(cls.startingImprovements || [])],
    inventory: c.inventory ?? [...(cls.inventory || [])],
    spells: c.spells ?? [...(cls.spells || [])],
    lore: c.lore ?? [...(cls.lore || [])],
    notes: c.notes ?? [],
    spellPower:
      typeof (c as Partial<Character> & { spellPower?: number }).spellPower ===
      'number'
        ? (c as Partial<Character> & { spellPower?: number }).spellPower!
        : calculateSpellPower(skills),
  } as Character;
};

export const loadCharacters = (): Character[] => {
  const raw = localStorage.getItem(CHARACTERS_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return (parsed as Partial<Character>[]).map((c) => normalizeCharacter(c));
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
  return (parsed as Partial<Character>[]).map((c) => normalizeCharacter(c));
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
