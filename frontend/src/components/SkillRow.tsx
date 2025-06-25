import { type FC, useEffect, useState } from 'react';
import type { Skill } from '../types';
import SkillRating from './SkillRating';
import { Theme } from '../hooks/useTheme';
import { textClasses, bgClasses, buttonClasses } from '../theme/styles';

interface Props {
  skill: Skill;
  base: number;
  bonus: number;
  save: (name: string, base: number) => void;
  update: (name: string, field: 'success' | 'failure') => void;
  improve: (name: string) => void;
  theme: Theme;
}

const SkillRow: FC<Props> = ({
  skill,
  base,
  bonus,
  save,
  update,
  improve,
  theme,
}) => {
  const [showTip, setShowTip] = useState(false);
  useEffect(() => {
    const hide = () => setShowTip(false);
    document.addEventListener('click', hide);
    return () => document.removeEventListener('click', hide);
  }, []);
  const improvement = skill.rating - base - bonus;
  const parts = [base];
  if (bonus) parts.push(bonus);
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
      <span
        className={`${textClasses[theme]} w-32 cursor-pointer relative group`}
        onClick={(e) => {
          e.stopPropagation();
          setShowTip((s) => !s);
        }}
      >
        {skill.name}
        <span
          role="tooltip"
          className={`absolute left-0 bottom-full mb-1 ${
            showTip ? 'block' : 'hidden group-hover:block'
          } bg-gray-800 text-white text-base rounded p-1 z-10 whitespace-nowrap pointer-events-none`}
        >
          {tooltip}
        </span>
      </span>
      <SkillRating
        rating={skill.rating}
        editValue={base}
        onSave={(r) => save(skill.name, r)}
        theme={theme}
      />
      <button
        onClick={() => update(skill.name, 'success')}
        className={`px-2 py-1 rounded ${skill.success ? 'bg-green-600' : buttonClasses[theme]}`}
      >
        S
      </button>
      <button
        onClick={() => update(skill.name, 'failure')}
        className={`px-2 py-1 rounded ${skill.failure ? 'bg-red-600' : buttonClasses[theme]}`}
      >
        F
      </button>
      <button
        onClick={() => improve(skill.name)}
        className={`px-2 py-1 rounded ${buttonClasses[theme]}`}
      >
        Improve
      </button>
    </div>
  );
};

export default SkillRow;
