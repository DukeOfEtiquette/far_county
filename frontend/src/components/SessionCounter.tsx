import React from 'react';
import type { Character } from '../types';
import { Theme } from '../hooks/useTheme';
import { textClasses, buttonClasses } from '../theme/styles';

interface Props {
  character: Character;
  onUpdate: (c: Character) => void;
  theme: Theme;
}

const SessionCounter: React.FC<Props> = ({ character, onUpdate, theme }) => {
  const increment = () => {
    const sessions = character.sessions + 1;
    const hp = Math.min(25, 8 + sessions);
    onUpdate({ ...character, sessions, hp });
  };

  return (
    <div className="flex items-center space-x-2">
      <span className={textClasses[theme]}>Sessions: {character.sessions}</span>
      <button
        onClick={increment}
        className={`px-2 py-1 rounded ${buttonClasses[theme]}`}
      >
        +1
      </button>
    </div>
  );
};

export default SessionCounter;
