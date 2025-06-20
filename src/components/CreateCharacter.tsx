import React, { useState } from 'react'
import { Character, InventoryItem } from '../types'
import { baseSkills, classes } from '../constants/defaultData'
import { generateCharacter } from '../utils/generateCharacter'
import NameInput from './NameInput'
import ClassPicker from './ClassPicker'
import SkillSelector from './SkillSelector'
import InventorySelector from './InventorySelector'

interface Props {
  onCreate: (c: Character) => void
}

const CreateCharacter: React.FC<Props> = ({ onCreate }) => {
  const [name, setName] = useState('')
  const [clsName, setClsName] = useState(classes[0].name)
  const [chosen, setChosen] = useState<Record<string, number>>({})
  const [loreInput, setLoreInput] = useState('')
  const [lore, setLore] = useState<string[]>([])
  const [inventory, setInventory] = useState<InventoryItem[]>([])

  const toggle = (skill: string, val: number) =>
    setChosen(p => ({ ...p, [skill]: p[skill] === val ? 20 : val }))

  const addLore = () => {
    if (!loreInput.trim()) return
    setLore(prev => [...prev, loreInput.trim()])
    setLoreInput('')
  }

  const handleCreate = () => {
    const char = generateCharacter(name, clsName, chosen, lore, inventory)
    if (!char) return

    onCreate(char)
    setName('')
    setChosen({})
    setLore([])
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
            className="px-3 py-2 bg-slate-600 rounded text-white"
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
      <button onClick={handleCreate} className="px-4 py-2 bg-gold-500 rounded text-slate-900 font-bold">Create</button>
    </div>
  )
}

export default CreateCharacter
