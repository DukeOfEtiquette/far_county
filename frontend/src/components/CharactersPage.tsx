import type { FC } from 'react';
import CharactersListPane from './CharactersListPane';
import CharacterDetailPane from './CharacterDetailPane';
import { Character } from '@src/types';
import { Theme } from '@src/hooks/useTheme';

interface Props {
  characters: Character[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onUpdate: (c: Character) => void;
  onDelete: (id: string) => void;
  theme: Theme;
}

const CharactersPage: FC<Props> = ({
  characters,
  activeId,
  onSelect,
  onUpdate,
  onDelete,
  theme,
}) => {
  const active = characters.find((c) => c.id === activeId) || null;

  return (
    <div className="grid md:grid-cols-3 gap-4">
      <CharactersListPane
        characters={characters}
        activeId={activeId}
        onSelect={onSelect}
        onDelete={onDelete}
        theme={theme}
      />
      <CharacterDetailPane
        character={active}
        onUpdate={onUpdate}
        theme={theme}
      />
    </div>
  );
};

export default CharactersPage;
