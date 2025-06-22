import React from 'react';
import { Character } from '../types';
import SkillList from './SkillList';
import AbilityList from './AbilityList';
import InventorySelector from './InventorySelector';
import SpellSelector from './SpellSelector';
import LoreList from './LoreList';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';

interface Props {
  character: Character;
  onUpdate: (c: Character) => void;
  theme: Theme;
}

const buttonClasses: Record<Theme, string> = {
  dark: 'bg-gray-700 text-white',
  western: 'bg-bronze text-amberlite',
  light: 'bg-gray-200 text-gray-900',
};

const CharacterSheet: React.FC<Props> = ({ character, onUpdate, theme }) => {
  const increment = () => {
    const sessions = character.sessions + 1;
    const hp = Math.min(25, 8 + sessions);
    onUpdate({ ...character, sessions, hp });
  };

  const addWound = () =>
    onUpdate({ ...character, wounds: character.wounds + 1 });

  const healWound = () =>
    onUpdate({ ...character, wounds: Math.max(0, character.wounds - 1) });

  const addDamage = () =>
    onUpdate({ ...character, damage: character.damage + 1 });

  const healDamage = () =>
    onUpdate({ ...character, damage: Math.max(0, character.damage - 1) });

  return (
    <div className="space-y-4">
      <h2 className={`text-2xl font-bold ${textClasses[theme]}`}>
        {character.name} – Level {character.level} {character.class.name}
      </h2>
      <p className={textClasses[theme]}>
        HP: {character.hp - character.wounds - character.damage}/{character.hp}{' '}
        | Wounds: {character.wounds} | Damage: {character.damage} | Dodge:{' '}
        {character.dodge} | Guard: {character.guard}
      </p>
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
      <div className="flex items-center space-x-2">
        <span className={textClasses[theme]}>
          Sessions: {character.sessions}
        </span>
        <button
          onClick={increment}
          className={`px-2 py-1 rounded ${buttonClasses[theme]}`}
        >
          +1
        </button>
      </div>
      <SkillList character={character} onUpdate={onUpdate} theme={theme} />
      <AbilityList abilities={character.abilities} theme={theme} />
      <InventorySelector
        items={character.inventory}
        onChange={(inv) => onUpdate({ ...character, inventory: inv })}
        theme={theme}
      />
      <SpellSelector
        spells={character.spells}
        onChange={(sp) => onUpdate({ ...character, spells: sp })}
        theme={theme}
      />
      <LoreList lore={character.lore} theme={theme} />
    </div>
  );
};

export default CharacterSheet;
