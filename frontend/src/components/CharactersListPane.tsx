import type { FC } from 'react';
import CharacterList from './CharacterList';
import { Character } from '@src/types';
import { Theme } from '@src/hooks/useTheme';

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
