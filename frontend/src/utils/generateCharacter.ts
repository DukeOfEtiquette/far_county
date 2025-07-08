import {
  Character,
  Skill,
  InventoryItem,
  ImprovementState,
  Improvement,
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
  favoredSkill: string,
  lore: string[],
  spells: string[],
  inventory: InventoryItem[],
  improvements: Improvement[],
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
  const bonuses = { ...cls.skillBonuses };
  if (favoredSkill && cls.favoredSkillBonus) {
    bonuses[favoredSkill] =
      (bonuses[favoredSkill] ?? 0) + cls.favoredSkillBonus;
  }
  Object.entries(bonuses).forEach(([skill, bonus]) => {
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
  const allImprovements = [
    ...(cls.startingImprovements ?? []).map((a) => ({ ...a })),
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
        skill: imp.skill,
        bonus: imp.bonus,
      };
    }),
  ];

  allImprovements.forEach((imp) => {
    if (imp.name === 'Expertise' && imp.skill) {
      const skill = skills.find((s) => s.name === imp.skill);
      if (skill) {
        const add = Math.min(10, Math.max(0, imp.bonus ?? 10));
        skill.rating += add;
        imp.bonus = imp.bonus ?? add;
      }
    }
  });

  const resilienceCount = allImprovements.filter(
    (i) => i.name === 'Resilience',
  ).length;
  const baseHp = calculateHp(skills, 0);
  const hp = Math.min(baseHp + resilienceCount, MAX_HP);

  return {
    id: uuid(),
    name,
    class: { ...cls, skillBonuses: bonuses },
    level: 1,
    sessions: 0,
    baseStats,
    skills,
    improvements: allImprovements,
    inventory: [...cls.inventory, ...inventory],
    spells: [...cls.spells, ...spells],
    lore: [...cls.lore, ...lore],
    notes: [],
    hp,
    wounds: 0,
    damage: 0,
    guard: calculateGuard(skills),
    dodge: calculateDodge(skills),
    spellPower: calculateSpellPower(skills),
  };
};
