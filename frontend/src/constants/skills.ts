export type SkillType = 'Saves' | 'Adventuring' | 'Combat';

export interface SkillInfo {
  name: string;
  type: SkillType;
}

export const SKILLS: SkillInfo[] = [
  { name: 'Brawling', type: 'Combat' },
  { name: 'Shooting', type: 'Combat' },
  { name: 'Grit', type: 'Saves' },
  { name: 'Might', type: 'Saves' },
  { name: 'Agility', type: 'Saves' },
  { name: 'Discipline', type: 'Saves' },
  { name: 'Vigilance', type: 'Saves' },
  { name: 'Luck', type: 'Saves' },
  { name: 'Stealth', type: 'Adventuring' },
  { name: 'Bushcraft', type: 'Adventuring' },
  { name: 'Medicine', type: 'Adventuring' },
  { name: 'Tinkering', type: 'Adventuring' },
];

export const BASE_SKILL_NAMES = SKILLS.map((s) => s.name);
