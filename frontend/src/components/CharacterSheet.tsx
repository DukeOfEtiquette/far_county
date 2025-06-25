import type { FC } from 'react';
import { Character } from '../types';
import SkillList from './SkillList';
import AbilityList from './AbilityList';
import WoundDamageControls from './WoundDamageControls';
import SessionCounter from './SessionCounter';
import { Theme } from '../hooks/useTheme';
import CharacterHeading from './CharacterHeading';
import useCharacterActions from '../hooks/useCharacterActions';
import CharacterAssets from './CharacterAssets';
import BaseStatList from './BaseStatList';

interface Props {
  character: Character;
  onUpdate: (c: Character) => void;
  theme: Theme;
}

const CharacterSheet: FC<Props> = ({ character, onUpdate, theme }) => {
  const actions = useCharacterActions(character, onUpdate);
  return (
    <div className="space-y-4">
      <CharacterHeading character={character} theme={theme} />
      <WoundDamageControls
        hp={character.hp}
        wounds={character.wounds}
        damage={character.damage}
        dodge={character.dodge}
        guard={character.guard}
        onAddWound={actions.addWound}
        onHealWound={actions.healWound}
        onAddDamage={actions.addDamage}
        onHealDamage={actions.healDamage}
        theme={theme}
      />
      <SessionCounter
        sessions={character.sessions}
        onIncrement={actions.increment}
        theme={theme}
      />
      <BaseStatList
        baseStats={character.baseStats}
        bonuses={character.class.skillBonuses}
        theme={theme}
      />
      <SkillList character={character} onUpdate={onUpdate} theme={theme} />
      <AbilityList abilities={character.abilities} theme={theme} />
      <CharacterAssets
        character={character}
        onUpdate={onUpdate}
        theme={theme}
      />
    </div>
  );
};

export default CharacterSheet;
