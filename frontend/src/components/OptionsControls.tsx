import type { FC } from 'react';
import AddItemControls from './AddItemControls';
import LoreInput from './LoreInput';
import SpellAbilityPickers from './SpellAbilityPickers';
import OptionsButtons from './OptionsButtons';
import useInventoryState from '@src/hooks/useInventoryState';
import useCreateCharacter from '@src/hooks/useCreateCharacter';
import { MAX_INVENTORY_ITEMS } from '@src/constants/limits';
import { Theme } from '@src/hooks/useTheme';

interface Props {
  state: ReturnType<typeof useCreateCharacter>;
  inv: ReturnType<typeof useInventoryState>;
  theme: Theme;
}

const OptionsControls: FC<Props> = ({ state, inv, theme }) => (
  <div className="space-y-2 border rounded p-2">
    <OptionsButtons
      onRandom={state.randomizeOptions}
      onClear={state.clearOptions}
      theme={theme}
    />
    <AddItemControls
      mode={inv.mode}
      tool={inv.tool}
      text={inv.text}
      canAdd={state.inventory.length < MAX_INVENTORY_ITEMS}
      setMode={inv.setMode}
      setTool={inv.setTool}
      setText={inv.setText}
      add={inv.add}
      theme={theme}
    />
    <SpellAbilityPickers state={state} theme={theme} />
    <LoreInput
      value={state.loreInput}
      onChange={state.setLoreInput}
      addLore={state.addLore}
      theme={theme}
    />
  </div>
);

export default OptionsControls;
