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
}) => {
  return (
    <div className="md:col-span-1">
      <div className="space-y-4 border rounded p-2">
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
};

export default CharactersListPane;
