import type { FC } from 'react';
import type { Skill } from '../types';
import SkillRating from './SkillRating';
import { Theme } from '../hooks/useTheme';
import { textClasses, bgClasses, buttonClasses } from '../theme/styles';

interface Props {
  skill: Skill;
  base: number;
  bonus: number;
  save: (name: string, rating: number) => void;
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
}) => (
  <div
    className={`flex items-center justify-between border p-2 rounded-lg ${bgClasses[theme]} ${
      theme === 'dark'
        ? 'border-gray-700'
        : theme === 'western'
          ? 'border-bronze'
          : 'border-gray-300'
    } ${textClasses[theme]}`}
  >
    <span className={`${textClasses[theme]} w-32`}>{skill.name}</span>
    <div className="text-center">
      <SkillRating rating={skill.rating} onSave={(r) => save(skill.name, r)} />
      <div className="text-xs">
        {base}%{bonus ? ` +${bonus}%` : ''}
      </div>
    </div>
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

export default SkillRow;
