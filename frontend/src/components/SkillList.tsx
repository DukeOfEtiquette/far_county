import { type FC, useEffect, useState } from 'react';
import type { Character } from '@src/types';
import SkillRow from './SkillRow';
import { useSkillImprovement } from '@src/hooks/useSkillImprovement';
import { Theme } from '@src/hooks/useTheme';
import {
  calculateHp,
  calculateDodge,
  calculateGuard,
  calculateSpellPower,
} from '@src/utils/derivedStats';

interface Props {
  character: Character;
  onUpdate: (c: Character) => void;
  theme: Theme;
}
const SkillList: FC<Props> = ({ character, onUpdate, theme }) => {
  const { update, improve } = useSkillImprovement(character, onUpdate);
  const [activeTip, setActiveTip] = useState<string | null>(null);
  useEffect(() => {
    const hide = () => setActiveTip(null);
    document.addEventListener('click', hide);
    return () => document.removeEventListener('click', hide);
  }, []);
  const save = (name: string, base: number) => {
    const bonus = character.class.skillBonuses[name] ?? 0;
    const skill = character.skills.find((s) => s.name === name);
    if (!skill) return;
    const improvement = skill.rating - (character.baseStats[name] ?? 0) - bonus;
    const rating = base + bonus + improvement;
    const skills = character.skills.map((s) =>
      s.name === name ? { ...s, rating } : s,
    );
    onUpdate({
      ...character,
      baseStats: { ...character.baseStats, [name]: base },
      skills,
      hp: skills.some((s) => s.name === 'Grit')
        ? calculateHp(skills, character.sessions)
        : character.hp,
      dodge: skills.some((s) => s.name === 'Agility')
        ? calculateDodge(skills)
        : character.dodge,
      guard: skills.some((s) => s.name === 'Brawling')
        ? calculateGuard(skills)
        : character.guard,
      spellPower: skills.some((s) => s.name === 'Discipline')
        ? calculateSpellPower(skills)
        : character.spellPower,
    });
  };
  return (
    <div className="space-y-2">
      {character.skills.map((skill) => {
        const base = character.baseStats[skill.name] ?? 0;
        const bonus = character.class.skillBonuses[skill.name] ?? 0;
        return (
          <SkillRow
            key={skill.name}
            skill={skill}
            base={base}
            bonus={bonus}
            activeTip={activeTip}
            setActiveTip={setActiveTip}
            save={save}
            update={update}
            improve={improve}
            theme={theme}
          />
        );
      })}
    </div>
  );
};
export default SkillList;
