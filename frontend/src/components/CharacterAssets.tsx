import type { FC } from 'react';
import InventorySelector from './InventorySelector';
import SpellSelector from './SpellSelector';
import LoreSelector from './LoreSelector';
import NotesSection from './NotesSection';
import { Character } from '@src/types';
import { Theme } from '@src/hooks/useTheme';

interface Props {
  character: Character;
  onUpdate: (c: Character) => void;
  theme: Theme;
}

const CharacterAssets: FC<Props> = ({ character, onUpdate, theme }) => (
  <>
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
    <LoreSelector
      lore={character.lore}
      onChange={(l) => onUpdate({ ...character, lore: l })}
      theme={theme}
    />
    <NotesSection
      notes={character.notes}
      onChange={(n) => onUpdate({ ...character, notes: n })}
      theme={theme}
    />
  </>
);

export default CharacterAssets;
