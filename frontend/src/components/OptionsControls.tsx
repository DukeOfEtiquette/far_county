import type { FC } from 'react';
import AddItemControls from './AddItemControls';
import LoreInput from './LoreInput';
import SpellImprovementPickers from './SpellImprovementPickers';
import ImprovementSelector from './ImprovementSelector';
import { IMPROVEMENTS } from '@src/constants/improvements';
import OptionsButtons from './OptionsButtons';
import useInventoryState from '@src/hooks/useInventoryState';
import useCreateCharacter from '@src/hooks/useCreateCharacter';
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
      canAdd={true}
      setMode={inv.setMode}
      setTool={inv.setTool}
      setText={inv.setText}
      add={inv.add}
      theme={theme}
    />
    <SpellImprovementPickers state={state} theme={theme} />
    <LoreInput
      value={state.loreInput}
      onChange={state.setLoreInput}
      addLore={state.addLore}
      theme={theme}
    />
    <ImprovementSelector
      improvements={state.improvements}
      options={IMPROVEMENTS.filter((a) => a.classes.includes(state.clsName))}
      onChange={state.setImprovements}
      theme={theme}
    />
  </div>
);

export default OptionsControls;
