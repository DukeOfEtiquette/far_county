import React from 'react';
import type { Character } from '../types';
import SkillRating from './SkillRating';
import { useSkillImprovement } from '../hooks/useSkillImprovement';
import { Theme } from '../hooks/useTheme';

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
        <div
          key={skill.name}
          className={`flex items-center justify-between border p-2 rounded-lg ${
            theme === 'dark'
              ? 'bg-gray-900 border-gray-700'
              : theme === 'western'
                ? 'bg-charred border-bronze'
                : 'bg-white border-gray-300'
          }`}
        >
          <span
            className={`${theme === 'light' ? 'text-gray-900' : theme === 'western' ? 'text-amberlite' : 'text-white'} w-32`}
          >
            {skill.name}
          </span>
          <SkillRating
            rating={skill.rating}
            onSave={(r) => save(skill.name, r)}
          />
          <button
            onClick={() => update(skill.name, 'success')}
            className={`px-2 py-1 rounded ${
              skill.success
                ? 'bg-green-600'
                : theme === 'dark'
                  ? 'bg-gray-700 text-white'
                  : theme === 'western'
                    ? 'bg-bronze text-amberlite'
                    : 'bg-gray-200 text-gray-900'
            }`}
          >
            S
          </button>
          <button
            onClick={() => update(skill.name, 'failure')}
            className={`px-2 py-1 rounded ${
              skill.failure
                ? 'bg-red-600'
                : theme === 'dark'
                  ? 'bg-gray-700 text-white'
                  : theme === 'western'
                    ? 'bg-bronze text-amberlite'
                    : 'bg-gray-200 text-gray-900'
            }`}
          >
            F
          </button>
          <button
            onClick={() => improve(skill.name)}
            className={`px-2 py-1 rounded ${
              theme === 'dark'
                ? 'bg-gray-700 text-white'
                : theme === 'western'
                  ? 'bg-bronze text-amberlite'
                  : 'bg-gray-200 text-gray-900'
            }`}
          >
            Improve
          </button>
        </div>
      ))}
    </div>
  );
};
export default SkillList;
