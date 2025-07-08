import type { FC } from 'react';
import { Character } from '@src/types';
import SkillList from './SkillList';
import ImprovementSelector from './ImprovementSelector';
import { IMPROVEMENTS } from '@src/constants/improvements';
import WoundDamageControls from './WoundDamageControls';
import SessionCounter from './SessionCounter';
import { Theme } from '@src/hooks/useTheme';
import CharacterHeading from './CharacterHeading';
import useCharacterActions from '@src/hooks/useCharacterActions';
import CharacterAssets from './CharacterAssets';
import NotesSection from './NotesSection';
import {
  skillBonus,
  calculateHp,
  calculateDodge,
  calculateGuard,
} from '@src/utils/derivedStats';
import { getSkillTooltip } from './getSkillTooltip';
import WeaponBonuses from './WeaponBonuses';

interface Props {
  character: Character;
  onUpdate: (c: Character) => void;
  theme: Theme;
}

const CharacterSheet: FC<Props> = ({ character, onUpdate, theme }) => {
  const actions = useCharacterActions(character, onUpdate);
  const abilityOptions = IMPROVEMENTS.filter((a) =>
    a.classes.includes(character.class.name),
  );
  const grit = character.skills.find((s) => s.name === 'Grit')?.rating ?? 0;
  const agility =
    character.skills.find((s) => s.name === 'Agility')?.rating ?? 0;
  const brawling =
    character.skills.find((s) => s.name === 'Brawling')?.rating ?? 0;
  const discipline =
    character.skills.find((s) => s.name === 'Discipline')?.rating ?? 0;
  const hpTip = getSkillTooltip(
    8,
    skillBonus(grit),
    calculateHp(character.skills, character.sessions),
  );
  const dodgeTip = getSkillTooltip(
    0,
    skillBonus(agility),
    calculateDodge(character.skills),
  );
  const guardTip = getSkillTooltip(
    0,
    skillBonus(brawling),
    calculateGuard(character.skills),
  );
  const spellPowerTip = getSkillTooltip(
    2,
    skillBonus(discipline),
    character.spellPower,
  );
  return (
    <div className="space-y-4">
      <CharacterHeading character={character} theme={theme} />
      <div className="space-y-2 border rounded p-2">
        <SessionCounter
          sessions={character.sessions}
          onIncrement={actions.increment}
          theme={theme}
        />
        <WoundDamageControls
          hp={character.hp}
          wounds={character.wounds}
          damage={character.damage}
          dodge={character.dodge}
          guard={character.guard}
          hpTip={hpTip}
          dodgeTip={dodgeTip}
          guardTip={guardTip}
          onAddWound={actions.addWound}
          onHealWound={actions.healWound}
          onAddDamage={actions.addDamage}
          onHealDamage={actions.healDamage}
          theme={theme}
        />
      </div>
      <SkillList character={character} onUpdate={onUpdate} theme={theme} />
      <ImprovementSelector
        improvements={character.improvements}
        options={abilityOptions}
        onChange={(abs) => onUpdate({ ...character, improvements: abs })}
        theme={theme}
      />
      <CharacterAssets
        character={character}
        onUpdate={onUpdate}
        spellPowerTip={spellPowerTip}
        theme={theme}
      />
      <WeaponBonuses theme={theme} />
      <NotesSection
        notes={character.notes}
        onChange={(n) => onUpdate({ ...character, notes: n })}
        theme={theme}
      />
    </div>
  );
};

export default CharacterSheet;
