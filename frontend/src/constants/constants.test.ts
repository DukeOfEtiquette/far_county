import { IMPROVEMENTS } from '@src/constants/improvements';
import { COMBAT_TOOLS } from '@src/constants/combatTools';
import { baseSkills, classes } from '@src/constants/defaultData';
import { RANDOM_NAMES, SUNDRY_OPTIONS } from '@src/constants/randomData';
import { SKILLS, BASE_SKILL_NAMES } from '@src/constants/skills';
import { SPELLS } from '@src/constants/spells';
import { RULES_TOKENS } from '@src/constants/rulesTokens';
import { WEAPON_PROFILES } from '@src/constants/weaponProfiles';
import type { ImprovementInfo, CharacterClass, Spell } from '@src/types';
import type { SkillInfo } from '@src/constants/skills';
import type { WeaponProfile } from '@src/types';

describe('constants integrity', () => {
  const hasUniqueNames = <T extends { name: string }>(
    arr: Array<T | string>,
  ) => {
    const names = arr.map((item) =>
      typeof item === 'string' ? item : item.name,
    );
    expect(new Set(names).size).toBe(names.length);
  };

  it('IMPROVEMENTS conforms to ImprovementInfo[]', () => {
    expect(Array.isArray(IMPROVEMENTS)).toBe(true);
    expect(IMPROVEMENTS.length).toBeGreaterThan(0);
    const imp: ImprovementInfo = IMPROVEMENTS[0];
    expect(imp).toEqual(
      expect.objectContaining({
        name: expect.any(String),
        description: expect.any(String),
        type: expect.any(String),
        classes: expect.any(Array),
      }),
    );
    hasUniqueNames(IMPROVEMENTS);
  });

  it('COMBAT_TOOLS is a unique string array', () => {
    expect(COMBAT_TOOLS.length).toBeGreaterThan(0);
    expect(typeof COMBAT_TOOLS[0]).toBe('string');
    hasUniqueNames(COMBAT_TOOLS);
  });

  it('baseSkills and BASE_SKILL_NAMES are identical unique arrays', () => {
    expect(baseSkills).toEqual(BASE_SKILL_NAMES);
    hasUniqueNames(baseSkills);
  });

  it('classes conforms to CharacterClass[]', () => {
    expect(classes.length).toBeGreaterThan(0);
    const cls: CharacterClass = classes[0];
    expect(cls).toEqual(
      expect.objectContaining({
        name: expect.any(String),
        skillBonuses: expect.any(Object),
        improvements: expect.any(Array),
        startingImprovements: expect.any(Array),
        inventory: expect.any(Array),
        spells: expect.any(Array),
        lore: expect.any(Array),
      }),
    );
    hasUniqueNames(classes as unknown as { name: string }[]);
  });

  it('RANDOM_NAMES and SUNDRY_OPTIONS are unique arrays of strings', () => {
    expect(RANDOM_NAMES.length).toBeGreaterThan(0);
    expect(SUNDRY_OPTIONS.length).toBeGreaterThan(0);
    expect(typeof RANDOM_NAMES[0]).toBe('string');
    expect(typeof SUNDRY_OPTIONS[0]).toBe('string');
    hasUniqueNames(RANDOM_NAMES);
    hasUniqueNames(SUNDRY_OPTIONS);
  });

  it('SKILLS conforms to SkillInfo[]', () => {
    expect(SKILLS.length).toBeGreaterThan(0);
    const skill: SkillInfo = SKILLS[0];
    expect(skill).toEqual(
      expect.objectContaining({
        name: expect.any(String),
        type: expect.any(String),
      }),
    );
    hasUniqueNames(SKILLS as unknown as { name: string }[]);
  });

  it('SPELLS conforms to Spell[]', () => {
    expect(SPELLS.length).toBeGreaterThan(0);
    const spell: Spell = SPELLS[0];
    expect(spell).toEqual(
      expect.objectContaining({
        name: expect.any(String),
        description: expect.any(String),
      }),
    );
    hasUniqueNames(SPELLS as unknown as { name: string }[]);
  });

  it('WEAPON_PROFILES conforms to WeaponProfile[]', () => {
    expect(WEAPON_PROFILES.length).toBeGreaterThan(0);
    const profile: WeaponProfile = WEAPON_PROFILES[0];
    expect(profile).toEqual(
      expect.objectContaining({
        name: expect.any(String),
        pointBlank: expect.anything(),
        close: expect.anything(),
        distant: expect.anything(),
      }),
    );
    hasUniqueNames(WEAPON_PROFILES as unknown as { name: string }[]);
  });

  it('RULES_TOKENS representative entry has expected structure', () => {
    expect(RULES_TOKENS[0]).toEqual(
      expect.objectContaining({
        type: expect.any(String),
      }),
    );
    expect(Array.isArray(RULES_TOKENS)).toBe(true);
  });
});
