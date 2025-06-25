import type { FC } from 'react';
import type { Character } from '../types';
import SkillRow from './SkillRow';
import { useSkillImprovement } from '../hooks/useSkillImprovement';
import { Theme } from '../hooks/useTheme';

interface Props {
  character: Character;
  onUpdate: (c: Character) => void;
  theme: Theme;
}
const SkillList: FC<Props> = ({ character, onUpdate, theme }) => {
  const { update, improve } = useSkillImprovement(character, onUpdate);
  const save = (name: string, rating: number) =>
    onUpdate({
      ...character,
      skills: character.skills.map((s) =>
        s.name === name ? { ...s, rating } : s,
      ),
    });
  return (
    <div className="space-y-2">
      {character.skills.map((skill) => (
        <SkillRow
          key={skill.name}
          skill={skill}
          base={character.baseStats[skill.name] ?? skill.rating}
          bonus={character.favoredStatBonuses[skill.name] ?? 0}
          save={save}
          update={update}
          improve={improve}
          theme={theme}
        />
      ))}
    </div>
  );
};
export default SkillList;
