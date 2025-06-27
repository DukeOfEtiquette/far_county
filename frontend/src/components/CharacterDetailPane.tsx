import type { FC } from 'react';
import CharacterSheet from './CharacterSheet';
import { Character } from '@src/types';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';

interface Props {
  character: Character | null;
  onUpdate: (c: Character) => void;
  theme: Theme;
}

const CharacterDetailPane: FC<Props> = ({ character, onUpdate, theme }) => (
  <div className="md:col-span-2">
    {character ? (
      <CharacterSheet character={character} onUpdate={onUpdate} theme={theme} />
    ) : (
      <p className={`${textClasses[theme]}`}>No character selected.</p>
    )}
  </div>
);

export default CharacterDetailPane;
