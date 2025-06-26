import type { FC } from 'react';
import SkillSelector from './SkillSelector';
import InventorySelector from './InventorySelector';
import SpellSelector from './SpellSelector';
import LoreSection from './LoreSection';
import { baseSkills } from '../constants/defaultData';
import useCreateCharacter from '../hooks/useCreateCharacter';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';

interface Props {
  state: ReturnType<typeof useCreateCharacter>;
  theme: Theme;
}

const CreateCharacterOptions: FC<Props> = ({ state, theme }) => (
  <>
    <div className="grid gap-4 md:grid-cols-3">
      <InventorySelector
        items={state.inventory}
        onChange={state.setInventory}
        theme={theme}
      />
      <SpellSelector
        spells={state.spells}
        onChange={state.setSpells}
        theme={theme}
      />
      <LoreSection
        lore={state.lore}
        loreInput={state.loreInput}
        onLoreInputChange={state.setLoreInput}
        addLore={state.addLore}
        theme={theme}
      />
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
  </>
);

export default CreateCharacterOptions;
