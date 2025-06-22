import React from 'react';
import { Character } from '../types';
import SkillList from './SkillList';
import AbilityList from './AbilityList';
import InventorySelector from './InventorySelector';
import SpellSelector from './SpellSelector';
import LoreList from './LoreList';
import WoundDamageControls from './WoundDamageControls';
import SessionCounter from './SessionCounter';
import StatsLine from './StatsLine';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';
interface Props { character: Character; onUpdate: (c: Character) => void; theme: Theme; }
const CharacterSheet: React.FC<Props> = ({ character, onUpdate, theme }) => {
  return (
    <div className="space-y-4">
      <h2 className={`text-2xl font-bold ${textClasses[theme]}`}>
        {character.name} – Level {character.level} {character.class.name}
      </h2>
      <StatsLine character={character} theme={theme} />
      <WoundDamageControls
        character={character}
        onUpdate={onUpdate}
        theme={theme}
      />
      <SessionCounter
        character={character}
        onUpdate={onUpdate}
        theme={theme}
      />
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
