import type { FC } from 'react';
import InventorySelector from './InventorySelector';
import SpellSelector from './SpellSelector';
import LoreSelector from './LoreSelector';
import { Character } from '@src/types';
import { Theme } from '@src/hooks/useTheme';

interface Props {
  character: Character;
  onUpdate: (c: Character) => void;
  spellPowerTip?: string;
  theme: Theme;
}

const CharacterAssets: FC<Props> = ({
  character,
  onUpdate,
  spellPowerTip,
  theme,
}) => (
  <>
    <InventorySelector
      items={character.inventory}
      onChange={(inv) => onUpdate({ ...character, inventory: inv })}
      theme={theme}
    />
    <SpellSelector
      spells={character.spells}
      onChange={(sp) => onUpdate({ ...character, spells: sp })}
      spellPower={character.spellPower}
      spellPowerTip={spellPowerTip}
      theme={theme}
    />
    <LoreSelector
      lore={character.lore}
      onChange={(l) => onUpdate({ ...character, lore: l })}
      theme={theme}
    />
  </>
);

export default CharacterAssets;
