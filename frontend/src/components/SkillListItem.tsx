import React from 'react';
import { Skill } from '../types/character';
import SkillRating from './SkillRating';
import { Theme } from '../hooks/useTheme';
import { textClasses, bgClasses, buttonClasses } from '../theme/styles';

interface Props {
  skill: Skill;
  update: (name: string, field: 'success' | 'failure') => void;
  improve: (name: string) => void;
  save: (rating: number) => void;
  theme: Theme;
}

const SkillListItem: React.FC<Props> = ({ skill, update, improve, save, theme }) => (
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
    <SkillRating rating={skill.rating} onSave={save} />
    <button
      onClick={() => update('success')}
      className={`px-2 py-1 rounded ${skill.success ? 'bg-green-600' : buttonClasses[theme]}`}
    >
      S
    </button>
    <button
      onClick={() => update('failure')}
      className={`px-2 py-1 rounded ${skill.failure ? 'bg-red-600' : buttonClasses[theme]}`}
    >
      F
    </button>
    <button onClick={improve} className={`px-2 py-1 rounded ${buttonClasses[theme]}`}>
      Improve
    </button>
  </div>
);

export default SkillListItem;
