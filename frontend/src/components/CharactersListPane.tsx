import type { FC } from 'react';
import CharacterList from './CharacterList';
import { Character } from '@src/types';
import { Theme } from '@src/hooks/useTheme';
import { Link } from 'react-router-dom';
import { inactiveClasses } from '@src/theme/classes';

interface Props {
  characters: Character[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  theme: Theme;
}

const CharactersListPane: FC<Props> = ({
  characters,
  activeId,
  onSelect,
  onDelete,
  theme,
}) => (
  <div className="md:col-span-1 space-y-4">
    <div
      className={`border rounded p-2 space-y-4 ${
        theme === 'dark'
          ? 'border-gray-700'
          : theme === 'western'
            ? 'border-bronze'
            : theme === 'eldritch'
              ? 'border-green-500'
              : 'border-gray-300'
      }`}
    >
      <div className="hidden md:flex">
        <Link
          to="/create"
          aria-label="Create"
          className={`flex-1 text-left p-2 rounded-lg ${inactiveClasses[theme]}`}
        >
          +
        </Link>
      </div>
      <CharacterList
        characters={characters}
        activeId={activeId}
        onSelect={onSelect}
        onDelete={onDelete}
        theme={theme}
      />
    </div>
  </div>
);

export default CharactersListPane;
