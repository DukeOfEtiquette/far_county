import type { FC } from 'react';
import useInventoryState from '@src/hooks/useInventoryState';
import useCreateCharacter from '@src/hooks/useCreateCharacter';
import { Theme } from '@src/hooks/useTheme';
import OptionsControls from './OptionsControls';
import InventorySection from './InventorySection';
import SpellsSection from './SpellsSection';
import AbilitiesSection from './AbilitiesSection';
import LoreSection from './LoreSection';
import SkillSection from './SkillSection';

interface Props {
  state: ReturnType<typeof useCreateCharacter>;
  theme: Theme;
}

const CreateCharacterOptions: FC<Props> = ({ state, theme }) => {
  const inv = useInventoryState(state.inventory, state.setInventory);
  const removeSpell = (name: string) =>
    state.setSpells(state.spells.filter((s) => s !== name));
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
      <AbilitiesSection
        abilities={state.abilities}
        remove={state.removeAbility}
        theme={theme}
      />
      <LoreSection lore={state.lore} theme={theme} />
      <SkillSection
        chosen={state.chosen}
        toggle={state.toggle}
        randomizeStats={state.randomizeStats}
        clearStats={state.clearStats}
        theme={theme}
      />
    </>
  );
};

export default CreateCharacterOptions;
