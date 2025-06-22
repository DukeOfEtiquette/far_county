import React from 'react';
import { Character } from '../types';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';

interface Props {
  character: Character;
  theme: Theme;
}

const CharacterHeading: React.FC<Props> = ({ character, theme }) => (
  <h2 className={`text-2xl font-bold ${textClasses[theme]}`}>
    {character.name} – Level {character.level} {character.class.name}
  </h2>
);

export default CharacterHeading;
