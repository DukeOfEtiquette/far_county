import type { FC } from 'react';
import CharacterList from './CharacterList';
import { Character } from '../types';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';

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
    <h2 className={`text-xl font-bold ${textClasses[theme]}`}>Characters</h2>
    <CharacterList
      characters={characters}
      activeId={activeId}
      onSelect={onSelect}
      onDelete={onDelete}
      theme={theme}
    />
  </div>
);

export default CharactersListPane;
