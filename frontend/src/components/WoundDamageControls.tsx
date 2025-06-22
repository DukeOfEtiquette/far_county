import React from 'react';
import type { Character } from '../types';
import { Theme } from '../hooks/useTheme';
import { buttonClasses } from '../theme/styles';

interface Props {
  character: Character;
  onUpdate: (c: Character) => void;
  theme: Theme;
}

const WoundDamageControls: React.FC<Props> = ({ character, onUpdate, theme }) => {
  const addWound = () =>
    onUpdate({ ...character, wounds: character.wounds + 1 });
  const healWound = () =>
    onUpdate({ ...character, wounds: Math.max(0, character.wounds - 1) });
  const addDamage = () =>
    onUpdate({ ...character, damage: character.damage + 1 });
  const healDamage = () =>
    onUpdate({ ...character, damage: Math.max(0, character.damage - 1) });

  return (
    <div className="flex items-center space-x-2">
      <button
        onClick={healWound}
        className={`px-2 py-1 rounded ${buttonClasses[theme]}`}
      >
        -1 Wound
      </button>
      <button
        onClick={addWound}
        className={`px-2 py-1 rounded ${buttonClasses[theme]}`}
      >
        +1 Wound
      </button>
      <button
        onClick={healDamage}
        className={`px-2 py-1 rounded ${buttonClasses[theme]}`}
      >
        -1 Damage
      </button>
      <button
        onClick={addDamage}
        className={`px-2 py-1 rounded ${buttonClasses[theme]}`}
      >
        +1 Damage
      </button>
    </div>
  );
};

export default WoundDamageControls;
