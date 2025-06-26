import { type FC, useState } from 'react';
import SkillSelector from './SkillSelector';
import InventoryHeading from './InventoryHeading';
import InventoryItems from './InventoryItems';
import AddItemControls from './AddItemControls';
import SpellHeading from './SpellHeading';
import SpellPicker from './SpellPicker';
import SelectedSpells from './SelectedSpells';
import LoreHeading from './LoreHeading';
import LoreInput from './LoreInput';
import LoreList from './LoreList';
import { baseSkills } from '../constants/defaultData';
import { SPELLS } from '../constants/spells';
import useCreateCharacter from '../hooks/useCreateCharacter';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';
import useInventoryState from '../hooks/useInventoryState';
import { MAX_INVENTORY_ITEMS } from '../constants/limits';

interface Props {
  state: ReturnType<typeof useCreateCharacter>;
  theme: Theme;
}

const CreateCharacterOptions: FC<Props> = ({ state, theme }) => {
  const inv = useInventoryState(state.inventory, state.setInventory);
  const [spellChoice, setSpellChoice] = useState(SPELLS[0].name);
  const addSpell = () => {
    if (!state.spells.includes(spellChoice))
      state.setSpells([...state.spells, spellChoice]);
  };
  const removeSpell = (name: string) =>
    state.setSpells(state.spells.filter((s) => s !== name));
  return (
    <>
      <div className="space-y-2 border p-2 rounded">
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
        <SpellPicker
          choice={spellChoice}
          setChoice={setSpellChoice}
          add={addSpell}
          theme={theme}
        />
        <LoreInput
          value={state.loreInput}
          onChange={state.setLoreInput}
          addLore={state.addLore}
          theme={theme}
        />
      </div>
      <InventoryHeading count={state.inventory.length} theme={theme} />
      <InventoryItems
        items={state.inventory}
        remove={inv.remove}
        toggleLow={inv.toggleLow}
        theme={theme}
      />
      <SpellHeading theme={theme} />
      <SelectedSpells
        spells={state.spells}
        remove={removeSpell}
        theme={theme}
      />
      <LoreHeading theme={theme} />
      {state.lore.length > 0 && <LoreList lore={state.lore} theme={theme} />}
      <p className={`${textClasses[theme]}`}>
        Pick 2 skills at 60, 2 at 50, 2 at 40
      </p>
      <SkillSelector
        skills={baseSkills}
        selected={state.chosen}
        onToggle={state.toggle}
        theme={theme}
      />
    </>
  );
};

export default CreateCharacterOptions;
