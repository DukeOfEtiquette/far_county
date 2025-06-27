import type { FC } from 'react';
import { Character } from '@src/types';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';

interface Props {
  character: Character;
  theme: Theme;
}

const CharacterHeading: FC<Props> = ({ character, theme }) => (
  <h2 className={`text-2xl font-bold ${textClasses[theme]}`}>
    {character.name} – Level {character.level} {character.class.name}
  </h2>
);

export default CharacterHeading;
