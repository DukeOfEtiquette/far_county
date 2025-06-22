import React from 'react';
import type { Character } from '../types';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';

interface Props {
  character: Character;
  theme: Theme;
}

const StatsLine: React.FC<Props> = ({ character, theme }) => (
  <p className={textClasses[theme]}>
    HP: {character.hp - character.wounds - character.damage}/{character.hp}{' '}
    | Wounds: {character.wounds} | Damage: {character.damage} | Dodge: {character.dodge} | Guard: {character.guard}
  </p>
);

export default StatsLine;
