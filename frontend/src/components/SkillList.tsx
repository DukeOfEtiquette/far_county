import React from 'react';
import type { Character } from '../types';
import SkillListItem from './SkillListItem';
import { useSkillImprovement } from '../hooks/useSkillImprovement';
import { Theme } from '../hooks/useTheme';
import { textClasses, bgClasses, buttonClasses } from '../theme/styles';

interface Props {
  character: Character;
  onUpdate: (c: Character) => void;
  theme: Theme;
}
const SkillList: React.FC<Props> = ({ character, onUpdate, theme }) => {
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
        <SkillListItem
          key={skill.name}
          skill={skill}
          update={(field) => update(skill.name, field)}
          improve={() => improve(skill.name)}
          save={(r) => save(skill.name, r)}
          theme={theme}
        />
      ))}
    </div>
  );
};
export default SkillList;
