import type { FC } from 'react';
import useInventoryState from '@src/hooks/useInventoryState';
import useCreateCharacter from '@src/hooks/useCreateCharacter';
import { Theme } from '@src/hooks/useTheme';
import OptionsControls from './OptionsControls';
import InventorySection from './InventorySection';
import SpellsSection from './SpellsSection';
import ImprovementsSection from './ImprovementsSection';
import { IMPROVEMENTS } from '@src/constants/improvements';
import useImprovementState from '@src/hooks/useImprovementState';
import { BASE_SKILL_NAMES } from '@src/constants/skills';
import LoreSection from './LoreSection';

interface Props {
  state: ReturnType<typeof useCreateCharacter>;
  theme: Theme;
}

const CreateCharacterOptions: FC<Props> = ({ state, theme }) => {
  const inv = useInventoryState(state.inventory, state.setInventory);
  const removeSpell = (name: string) =>
    state.setSpells(state.spells.filter((s) => s !== name));
  const abilityOptions = IMPROVEMENTS.filter(
    (a) =>
      Array.isArray(a.classes) &&
      state.clsName &&
      a.classes.includes(state.clsName),
  );
  const { remove, toggleUsed } = useImprovementState(
    state.improvements,
    state.setImprovements,
    abilityOptions,
    BASE_SKILL_NAMES,
  );
  return (
    <>
      <OptionsControls state={state} inv={inv} theme={theme} />
      <InventorySection
        count={state.inventory.length}
        items={state.inventory}
        remove={inv.remove}
        toggleLow={inv.toggleLow}
        theme={theme}
      />
      <SpellsSection spells={state.spells} remove={removeSpell} theme={theme} />
      <ImprovementsSection
        improvements={state.improvements}
        remove={remove}
        toggleUsed={toggleUsed}
        theme={theme}
      />
      <LoreSection lore={state.lore} theme={theme} />
    </>
  );
};

export default CreateCharacterOptions;
