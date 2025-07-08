import {
  Character,
  Skill,
  InventoryItem,
  ImprovementState,
  Improvement,
  CharacterClass,
} from '@src/types';
import { classes } from '@src/constants/defaultData';
import { IMPROVEMENTS } from '@src/constants/improvements';
import { SKILLS } from '@src/constants/skills';
import { roll } from './random';
import { uuid } from './uuid';
import { MAX_HP } from '@src/constants/limits';
import {
  calculateHp,
  calculateDodge,
  calculateGuard,
  calculateSpellPower,
} from './derivedStats';

export const generateCharacter = (
  name: string,
  clsName: string,
  chosen: Record<string, number>,
  lore: string[],
  spells: string[],
  inventory: InventoryItem[],
  improvements: Improvement[],
  favoredSkill?: string,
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
  const clsData: CharacterClass = {
    ...cls,
    skillBonuses: { ...cls.skillBonuses },
  };
  if (favoredSkill && cls.chooseFavoredSkill) {
    clsData.skillBonuses[favoredSkill] =
      (clsData.skillBonuses[favoredSkill] ?? 0) + cls.chooseFavoredSkill;
  }
  Object.entries(clsData.skillBonuses).forEach(([skill, bonus]) => {
    const b = Number(bonus);
    const existing = skills.find((s) => s.name === skill);
    if (existing) {
      existing.rating += b;
    } else {
      const type = SKILLS.find((s) => s.name === skill)?.type || 'Saves';
      const base = 20 + roll(10);
      baseStats[skill] = base;
      skills.push({
        name: skill,
        type,
        rating: base + b,
        success: false,
        failure: false,
      });
    }
  });
  const allImprovements = [
    ...cls.improvements.map((a) => ({ ...a })),
    ...improvements.map((imp) => {
      const info = IMPROVEMENTS.find((a) => a.name === imp.name);
      return {
        name: imp.name,
        description: imp.description || info?.description || '',
        state:
          imp.state ??
          ((info?.type === 'permanent'
            ? 'permanent'
            : 'active') as ImprovementState),
      };
    }),
  ];

  const resilienceCount = allImprovements.filter(
    (i) => i.name === 'Resilience',
  ).length;
  const baseHp = calculateHp(skills, 0);
  const hp = Math.min(baseHp + resilienceCount, MAX_HP);

  return {
    id: uuid(),
    name,
    class: clsData,
    level: 1,
    sessions: 0,
    baseStats,
    skills,
    improvements: allImprovements,
    inventory: [...clsData.inventory, ...inventory],
    spells: [...clsData.spells, ...spells],
    lore: [...clsData.lore, ...lore],
    notes: [],
    hp,
    wounds: 0,
    damage: 0,
    guard: calculateGuard(skills),
    dodge: calculateDodge(skills),
    spellPower: calculateSpellPower(skills),
  };
};
