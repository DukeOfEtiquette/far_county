import type { FC } from 'react';
import type { Skill } from '@src/types';
import SkillRating from './SkillRating';
import SkillName from './atoms/SkillName';
import SkillActions from './atoms/SkillActions';
import { Theme } from '@src/hooks/useTheme';
import { textClasses, bgClasses } from '@src/theme/styles';

interface Props {
  skill: Skill;
  base: number;
  bonus: number;
  activeTip: string | null;
  setActiveTip: (name: string | null) => void;
  save: (name: string, base: number) => void;
  update: (name: string, field: 'success' | 'failure') => void;
  improve: (name: string) => void;
  theme: Theme;
}

const SkillRow: FC<Props> = ({
  skill,
  base,
  bonus,
  activeTip,
  setActiveTip,
  save,
  update,
  improve,
  theme,
}) => {
  const showTip = activeTip === skill.name;
  const parts = [base];
  if (bonus) parts.push(bonus);
  const improvement = skill.rating - base - bonus;
  if (improvement) parts.push(improvement);
  const tooltip =
    parts.length === 1
      ? `${skill.rating}`
      : `${parts.join(' + ')} = ${skill.rating}`;

  return (
    <div
      className={`flex items-center justify-between border p-2 rounded-lg ${bgClasses[theme]} ${
        theme === 'dark'
          ? 'border-gray-700'
          : theme === 'western'
            ? 'border-bronze'
            : 'border-gray-300'
      } ${textClasses[theme]}`}
    >
      <SkillName
        name={skill.name}
        showTip={showTip}
        tooltip={tooltip}
        theme={theme}
        setActiveTip={setActiveTip}
      />
      <SkillRating
        rating={skill.rating}
        editValue={base}
        onSave={(r) => save(skill.name, r)}
        theme={theme}
      />
      <SkillActions
        name={skill.name}
        success={skill.success}
        failure={skill.failure}
        update={update}
        improve={improve}
        theme={theme}
      />
    </div>
  );
};

export default SkillRow;
