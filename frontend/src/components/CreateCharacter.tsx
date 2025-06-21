import React, { useState, useEffect } from 'react'
import { Character, InventoryItem } from '../types'
import { baseSkills, classes } from '../constants/defaultData'
import { COMBAT_TOOLS } from '../constants/combatTools'
import { RANDOM_NAMES, SUNDRY_OPTIONS } from '../constants/randomData'
import { generateCharacter } from '../utils/generateCharacter'
import {
  loadCreateFormState,
  saveCreateFormState,
  clearCreateFormState,
} from '../utils/createFormStorage'
import NameInput from './NameInput'
import ClassPicker from './ClassPicker'
import SkillSelector from './SkillSelector'
import InventorySelector from './InventorySelector'
import SpellSelector from './SpellSelector'

interface Props {
  onCreate: (c: Character) => void
}

const CreateCharacter: React.FC<Props> = ({ onCreate }) => {
  const initial = loadCreateFormState()
  const [name, setName] = useState(initial.name)
  const [clsName, setClsName] = useState(initial.clsName)
  const [chosen, setChosen] = useState<Record<string, number>>(initial.chosen)
  const [loreInput, setLoreInput] = useState(initial.loreInput)
  const [lore, setLore] = useState<string[]>(initial.lore)
  const [spells, setSpells] = useState<string[]>(initial.spells)
  const [inventory, setInventory] = useState<InventoryItem[]>(initial.inventory)

  useEffect(() => {
    saveCreateFormState({
      name,
      clsName,
      chosen,
      loreInput,
      lore,
      spells,
      inventory,
    })
  }, [name, clsName, chosen, loreInput, lore, spells, inventory])

  const shuffle = <T,>(arr: T[]): T[] =>
    [...arr].sort(() => Math.random() - 0.5)

  const randomize = () => {
    setName(
      RANDOM_NAMES[Math.floor(Math.random() * RANDOM_NAMES.length)]
    )
    const skills = shuffle(baseSkills)
    const picks: Record<string, number> = {}
    skills.slice(0, 2).forEach(s => (picks[s] = 60))
    skills.slice(2, 4).forEach(s => (picks[s] = 50))
    skills.slice(4, 6).forEach(s => (picks[s] = 40))
    setChosen(picks)
    const tool = COMBAT_TOOLS[Math.floor(Math.random() * COMBAT_TOOLS.length)]
    const count = Math.floor(Math.random() * 6)
    const sundries = shuffle(SUNDRY_OPTIONS)
      .slice(0, count)
      .map(name => ({ name, low: false }))
    setInventory([tool, ...sundries])
  }

  const toggle = (skill: string, val: number) =>
    setChosen(p => ({ ...p, [skill]: p[skill] === val ? 20 : val }))

  const addLore = () => {
    if (!loreInput.trim()) return
    setLore(prev => [...prev, loreInput.trim()])
    setLoreInput('')
  }

  const handleCreate = () => {
    const char = generateCharacter(name, clsName, chosen, lore, spells, inventory)
    if (!char) return

    onCreate(char)
    clearCreateFormState()
    setName('')
    setClsName(classes[0].name)
    setChosen({})
    setLoreInput('')
    setLore([])
    setSpells([])
    setInventory([])
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl text-white font-bold">Create Character</h2>
      <NameInput value={name} onChange={setName} />
      <ClassPicker value={clsName} classes={classes} onChange={setClsName} />
      <p className="text-white">Pick 2 skills at 60, 2 at 50, 2 at 40</p>
      <SkillSelector skills={baseSkills} selected={chosen} onToggle={toggle} />
      <InventorySelector items={inventory} onChange={setInventory} />
      <SpellSelector spells={spells} onChange={setSpells} />
      <div className="space-y-2">
        <h3 className="text-white font-bold">Lore</h3>
        <div className="flex space-x-2">
          <input
            className="flex-1 p-2 rounded bg-slate-700 text-white"
            placeholder="Add lore"
            value={loreInput}
            onChange={e => setLoreInput(e.target.value)}
          />
          <button
            onClick={addLore}
            className="px-3 py-2 bg-county-700 hover:bg-county-600 rounded text-white transition-colors"
          >
            Add
          </button>
        </div>
        {lore.length > 0 && (
          <ul className="list-disc list-inside text-white">
            {lore.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>
      <div className="flex space-x-2">
        <button
          onClick={randomize}
          className="px-4 py-2 bg-county-700 hover:bg-county-600 rounded text-white transition-colors"
        >
          Random
        </button>
        <button
          onClick={handleCreate}
          className="px-4 py-2 bg-gold-500 rounded text-slate-900 font-bold"
        >
          Create
        </button>
      </div>
    </div>
  )
}

export default CreateCharacter
