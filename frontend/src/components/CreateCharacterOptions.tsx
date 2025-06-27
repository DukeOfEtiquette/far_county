import type { FC } from 'react';
import { useState, useEffect } from 'react';
import SkillSelector from './SkillSelector';
import AddItemControls from './AddItemControls';
import InventoryHeading from './InventoryHeading';
import InventoryItems from './InventoryItems';
import SpellPicker from './SpellPicker';
import SelectedSpells from './SelectedSpells';
import LoreInput from './LoreInput';
import LoreHeading from './LoreHeading';
import LoreList from './LoreList';
import useInventoryState from '@src/hooks/useInventoryState';
import { SPELLS } from '@src/constants/spells';
import { MAX_INVENTORY_ITEMS } from '@src/constants/limits';
import { baseSkills } from '@src/constants/defaultData';
import useCreateCharacter from '@src/hooks/useCreateCharacter';
import { Theme } from '@src/hooks/useTheme';
import { textClasses, buttonClasses } from '@src/theme/styles';
import { deleteClasses } from '@src/theme/classes';
import AbilityPicker from './AbilityPicker';
import SelectedAbilities from './SelectedAbilities';
import { ABILITIES } from '@src/constants/abilities';

interface Props {
  state: ReturnType<typeof useCreateCharacter>;
  theme: Theme;
}

const CreateCharacterOptions: FC<Props> = ({ state, theme }) => {
  const inv = useInventoryState(state.inventory, state.setInventory);
  const [spellChoice, setSpellChoice] = useState(SPELLS[0].name);
  const abilityOptions = ABILITIES.filter((a) =>
    a.classes.includes(state.clsName),
  );
  const [abilityChoice, setAbilityChoice] = useState(
    abilityOptions[0]?.name ?? '',
  );
  useEffect(() => {
    setAbilityChoice(abilityOptions[0]?.name ?? '');
  }, [state.clsName, abilityOptions]);
  const addSpell = () => {
    if (!state.spells.includes(spellChoice)) {
      state.setSpells([...state.spells, spellChoice]);
    }
  };
  const removeSpell = (name: string) =>
    state.setSpells(state.spells.filter((s) => s !== name));

  return (
    <>
      <div className="space-y-2 border rounded p-2">
        <div className="flex gap-2">
          <button
            onClick={state.randomizeOptions}
            className={`flex-1 px-4 py-2 rounded ${buttonClasses[theme]}`}
          >
            Random
          </button>
          <button
            onClick={state.clearOptions}
            className={`flex-1 px-4 py-2 rounded text-white ${deleteClasses[theme]}`}
          >
            Clear
          </button>
        </div>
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
        <AbilityPicker
          options={abilityOptions}
          choice={abilityChoice}
          setChoice={setAbilityChoice}
          add={() => state.addAbility(abilityChoice)}
          theme={theme}
        />
        <LoreInput
          value={state.loreInput}
          onChange={state.setLoreInput}
          addLore={state.addLore}
          theme={theme}
        />
      </div>

      <div className="space-y-2 border rounded p-2">
        <InventoryHeading count={state.inventory.length} theme={theme} />
        <InventoryItems
          items={state.inventory}
          remove={inv.remove}
          toggleLow={inv.toggleLow}
          theme={theme}
        />
      </div>

      <div className="space-y-2 border rounded p-2">
        <h3 className={`font-bold ${textClasses[theme]}`}>Spells</h3>
        <SelectedSpells
          spells={state.spells}
          remove={removeSpell}
          theme={theme}
        />
      </div>

      <div className="space-y-2 border rounded p-2">
        <h3 className={`font-bold ${textClasses[theme]}`}>Abilities</h3>
        <SelectedAbilities
          abilities={state.abilities}
          remove={state.removeAbility}
          theme={theme}
        />
      </div>

      <div className="space-y-2 border rounded p-2">
        <LoreHeading theme={theme} />
        {state.lore.length > 0 && <LoreList lore={state.lore} theme={theme} />}
      </div>

      <div className="space-y-2 border rounded p-2">
        <div className="flex gap-2">
          <button
            onClick={state.randomizeStats}
            className={`flex-1 px-4 py-2 rounded ${buttonClasses[theme]}`}
          >
            Random
          </button>
          <button
            onClick={state.clearStats}
            className={`flex-1 px-4 py-2 rounded text-white ${deleteClasses[theme]}`}
          >
            Clear
          </button>
        </div>
        <p className={`${textClasses[theme]}`}>
          Pick 2 skills at 60, 2 at 50, 2 at 40
        </p>
        <SkillSelector
          skills={baseSkills}
          selected={state.chosen}
          onToggle={state.toggle}
          theme={theme}
        />
      </div>
    </>
  );
};

export default CreateCharacterOptions;
