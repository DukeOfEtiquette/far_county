import type { FC } from 'react';
import InventorySelector from './InventorySelector';
import SpellSelector from './SpellSelector';
import LoreSelector from './LoreSelector';
import { Character } from '@src/types';
import { Theme } from '@src/hooks/useTheme';
import { skillBonus } from '@src/utils/derivedStats';
import { getSkillTooltip } from './getSkillTooltip';

interface Props {
  character: Character;
  onUpdate: (c: Character) => void;
  theme: Theme;
}

const CharacterAssets: FC<Props> = ({ character, onUpdate, theme }) => {
  const discipline =
    character.skills.find((s) => s.name === 'Discipline')?.rating ?? 0;
  const spellPowerTip = getSkillTooltip(
    2,
    skillBonus(discipline),
    character.spellPower,
  );
  return (
    <>
      <InventorySelector
        items={character.inventory}
        onChange={(inv) => onUpdate({ ...character, inventory: inv })}
        theme={theme}
      />
      <SpellSelector
        spells={character.spells}
        spellPower={character.spellPower}
        spellPowerTip={spellPowerTip}
        onChange={(sp) => onUpdate({ ...character, spells: sp })}
        theme={theme}
      />
      <LoreSelector
        lore={character.lore}
        onChange={(l) => onUpdate({ ...character, lore: l })}
        theme={theme}
      />
    </>
  );
};

export default CharacterAssets;
