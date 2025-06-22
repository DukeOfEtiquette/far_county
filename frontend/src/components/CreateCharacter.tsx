import React from 'react'
import { Character } from '../types'
import { baseSkills, classes } from '../constants/defaultData'
import NameInput from './NameInput'
import ClassPicker from './ClassPicker'
import SkillSelector from './SkillSelector'
import InventorySelector from './InventorySelector'
import SpellSelector from './SpellSelector'
import LoreSection from './LoreSection'
import Randomizer from './Randomizer'
import useCreateCharacter from '../hooks/useCreateCharacter'
import useTheme from '../hooks/useTheme'

interface Props { onCreate: (c: Character) => void }

const CreateCharacter: React.FC<Props> = ({ onCreate }) => {
  const { theme } = useTheme()
  const state = useCreateCharacter(onCreate)
  return (
    <div className="space-y-4" data-theme={theme}>
      <h2 className="text-xl font-bold text-amberlite">Create Character</h2>
      <NameInput value={state.name} onChange={state.setName} />
      <ClassPicker value={state.clsName} classes={classes} onChange={state.setClsName} />
      <p className="text-amberlite">Pick 2 skills at 60, 2 at 50, 2 at 40</p>
      <SkillSelector skills={baseSkills} selected={state.chosen} onToggle={state.toggle} />
      <InventorySelector items={state.inventory} onChange={state.setInventory} />
      <SpellSelector spells={state.spells} onChange={state.setSpells} />
      <LoreSection
        lore={state.lore}
        loreInput={state.loreInput}
        onLoreInputChange={state.setLoreInput}
        addLore={state.addLore}
      />
      <Randomizer onRandom={state.randomize} onCreate={state.handleCreate} />
    </div>
  )
}

export default CreateCharacter
