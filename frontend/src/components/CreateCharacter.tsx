import React from 'react';
import { Character } from '../types';
import { baseSkills, classes } from '../constants/defaultData';
import NameInput from './NameInput';
import ClassPicker from './ClassPicker';
import SkillSelector from './SkillSelector';
import InventorySelector from './InventorySelector';
import SpellSelector from './SpellSelector';
import LoreSection from './LoreSection';
import Randomizer from './Randomizer';
import useCreateCharacter from '../hooks/useCreateCharacter';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';

interface Props {
  onCreate: (c: Character) => void;
  theme: Theme;
}

const CreateCharacter: React.FC<Props> = ({ onCreate, theme }) => {
  const state = useCreateCharacter(onCreate);
  return (
    <div className="space-y-4">
      <h2 className={`text-xl font-bold ${textClasses[theme]}`}>
        Create Character
      </h2>
      <NameInput value={state.name} onChange={state.setName} theme={theme} />
      <ClassPicker
        value={state.clsName}
        classes={classes}
        onChange={state.setClsName}
        theme={theme}
      />
      <p className={`${textClasses[theme]}`}>
        Pick 2 skills at 60, 2 at 50, 2 at 40
      </p>
      <SkillSelector
        skills={baseSkills}
        selected={state.chosen}
        onToggle={state.toggle}
        theme={theme}
      />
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
      <Randomizer
        onRandom={state.randomize}
        onCreate={state.handleCreate}
        theme={theme}
      />
    </div>
  );
};

export default CreateCharacter;
