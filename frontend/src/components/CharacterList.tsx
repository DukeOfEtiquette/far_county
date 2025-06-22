import React from 'react';
import { Character } from '../types';
import { Theme } from '../hooks/useTheme';

interface Props {
  characters: Character[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  theme: Theme;
}

const activeClasses: Record<Theme, string> = {
  dark: 'bg-gray-700 text-white',
  western: 'bg-gold-500 text-charred',
  light: 'bg-gray-200 text-gray-900',
};

const inactiveClasses: Record<Theme, string> = {
  dark: 'bg-gray-900 text-white',
  western: 'bg-charred text-amberlite',
  light: 'bg-white text-gray-900',
};

const deleteClasses: Record<Theme, string> = {
  dark: 'bg-red-600',
  western: 'bg-red-500',
  light: 'bg-red-500',
};

const CharacterList: React.FC<Props> = ({
  characters,
  activeId,
  onSelect,
  onDelete,
  theme,
}) => (
  <div className="space-y-2">
    {characters.map((c) => (
      <div key={c.id} className="flex">
        <button
          onClick={() => onSelect(c.id)}
          className={`flex-1 text-left p-2 rounded-l-lg ${
            activeId === c.id ? activeClasses[theme] : inactiveClasses[theme]
          }`}
        >
          {c.name} (Lvl {c.level} {c.class.name} – Sessions {c.sessions})
        </button>
        <button
          onClick={() => onDelete(c.id)}
          className={`px-2 text-white rounded-r-lg ${deleteClasses[theme]}`}
        >
          Delete
        </button>
      </div>
    ))}
  </div>
);

export default CharacterList;
