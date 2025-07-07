import type { FC } from 'react';
import { Character } from '@src/types';
import SkillList from './SkillList';
import AbilitySelector from './AbilitySelector';
import { ABILITIES } from '@src/constants/abilities';
import WoundDamageControls from './WoundDamageControls';
import SessionCounter from './SessionCounter';
import { Theme } from '@src/hooks/useTheme';
import CharacterHeading from './CharacterHeading';
import useCharacterActions from '@src/hooks/useCharacterActions';
import CharacterAssets from './CharacterAssets';
import NotesSection from './NotesSection';
import WeaponBonuses from './WeaponBonuses';

interface Props {
  character: Character;
  onUpdate: (c: Character) => void;
  theme: Theme;
}

const CharacterSheet: FC<Props> = ({ character, onUpdate, theme }) => {
  const actions = useCharacterActions(character, onUpdate);
  const abilityOptions = ABILITIES.filter((a) =>
    a.classes.includes(character.class.name),
  );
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
      <SkillList character={character} onUpdate={onUpdate} theme={theme} />
      <AbilitySelector
        abilities={character.abilities}
        options={abilityOptions}
        onChange={(abs) => onUpdate({ ...character, abilities: abs })}
        theme={theme}
      />
      <CharacterAssets
        character={character}
        onUpdate={onUpdate}
        theme={theme}
      />
      <NotesSection
        notes={character.notes}
        onChange={(n) => onUpdate({ ...character, notes: n })}
        theme={theme}
      />
      <WeaponBonuses theme={theme} />
    </div>
  );
};

export default CharacterSheet;
