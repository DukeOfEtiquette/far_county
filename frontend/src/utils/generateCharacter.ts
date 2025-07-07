import { Character, Skill, InventoryItem } from '@src/types';
import { classes } from '@src/constants/defaultData';
import { ABILITIES } from '@src/constants/abilities';
import { SKILLS } from '@src/constants/skills';
import { roll } from './random';
import { uuid } from './uuid';
import { skillBonus } from './skillBonus';

export const generateCharacter = (
  name: string,
  clsName: string,
  chosen: Record<string, number>,
  lore: string[],
  spells: string[],
  inventory: InventoryItem[],
  abilities: string[],
): Character | null => {
  if (!name) return null;
  const baseStats: Record<string, number> = {};
  const skills: Skill[] = SKILLS.map((info) => {
    const base = (chosen[info.name] ?? 20) + roll(10);
    baseStats[info.name] = base;
    return {
      name: info.name,
      type: info.type,
      rating: base,
      success: false,
      failure: false,
    };
  });
  const cls = classes.find((c) => c.name === clsName);
  if (!cls) return null;
  Object.entries(cls.skillBonuses).forEach(([skill, bonus]) => {
    const existing = skills.find((s) => s.name === skill);
    if (existing) {
      existing.rating += bonus;
    } else {
      const type = SKILLS.find((s) => s.name === skill)?.type || 'Saves';
      const base = 20 + roll(10);
      baseStats[skill] = base;
      skills.push({
        name: skill,
        type,
        rating: base + bonus,
        success: false,
        failure: false,
      });
    }
  });
  const brawling = skills.find((s) => s.name === 'Brawling')!.rating;
  const agility = skills.find((s) => s.name === 'Agility')!.rating;
  const grit = skills.find((s) => s.name === 'Grit')!.rating;
  return {
    id: uuid(),
    name,
    class: cls,
    level: 1,
    sessions: 0,
    baseStats,
    skills,
    abilities: [
      ...cls.abilities.map((a) => ({ ...a })),
      ...abilities.map((name) => {
        const info = ABILITIES.find((a) => a.name === name);
        return { name, description: info ? info.description : '' };
      }),
    ],
    inventory: [...cls.inventory, ...inventory],
    spells: [...cls.spells, ...spells],
    lore: [...cls.lore, ...lore],
    notes: [],
    hp: 8 + skillBonus(grit),
    wounds: 0,
    damage: 0,
    guard: skillBonus(brawling),
    dodge: skillBonus(agility),
  };
};
