import React, { useState } from 'react'
import { Character, Skill, CharacterClass } from '../types'

const baseSkills = [
  'Grit',
  'Might',
  'Agility',
  'Discipline',
  'Brawling',
  'Dodge',
  'Lore',
  'Spellcasting',
  'Luck'
]

const classes: CharacterClass[] = [
  {
    name: 'Adventurer',
    skillBonuses: { Luck: 10 },
    abilities: ['Cheat Death'],
    inventory: [],
    spells: []
  },
  { name: 'Mage', skillBonuses: {}, abilities: [], inventory: [], spells: [] },
  { name: 'Rogue', skillBonuses: {}, abilities: [], inventory: [], spells: [] }
]

const roll = (sides: number) => Math.floor(Math.random() * sides) + 1

interface Props {
  onCreate: (c: Character) => void
}

const CreateCharacter: React.FC<Props> = ({ onCreate }) => {
  const [name, setName] = useState('')
  const [clsName, setClsName] = useState(classes[0].name)
  const [chosen, setChosen] = useState<{[k:string]: number}>({})

  const toggle = (skill: string, value: number) => {
    setChosen(prev => ({ ...prev, [skill]: prev[skill] === value ? 20 : value }))
  }

  const handleCreate = () => {
    if (!name) return
    const skills: Skill[] = baseSkills.map(s => {
      const rating = chosen[s] ?? 20
      return { name: s, rating: rating + roll(10), success: false, failure: false }
    })
    const charClass = classes.find(c => c.name === clsName)!
    Object.entries(charClass.skillBonuses).forEach(([skill, bonus]) => {
      const existing = skills.find(s => s.name === skill)
      if (existing) {
        existing.rating += bonus
      } else {
        skills.push({ name: skill, rating: 20 + roll(10) + bonus, success: false, failure: false })
      }
    })
    const grit = skills.find(s => s.name === 'Grit')!.rating
    const brawling = skills.find(s => s.name === 'Brawling')!.rating
    const agility = skills.find(s => s.name === 'Agility')!.rating
    const char: Character = {
      id: Math.random().toString(36).slice(2),
      name,
      class: charClass,
      level: 1,
      skills,
      abilities: [...charClass.abilities],
      inventory: [...charClass.inventory],
      spells: [...charClass.spells],
      hp: 8 + Math.floor(grit / 10),
      guard: Math.floor(brawling / 10),
      dodge: Math.floor(agility / 10)
    }
    onCreate(char)
    setName('')
    setChosen({})
  }

  const countValue = (val:number) => Object.values(chosen).filter(v => v===val).length

  return (
    <div className="space-y-4">
      <h2 className="text-xl text-white font-bold">Create Character</h2>
      <input
        className="w-full p-2 rounded bg-slate-700 text-white"
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <select
        className="w-full p-2 rounded bg-slate-700 text-white"
        value={clsName}
        onChange={e => setClsName(e.target.value)}
      >
        {classes.map(c => (
          <option key={c.name}>{c.name}</option>
        ))}
      </select>
      <p className="text-white">Pick 2 skills at 60, 2 at 50, 2 at 40</p>
      <div className="grid grid-cols-2 gap-2">
        {baseSkills.map(skill => (
          <div key={skill} className="flex items-center space-x-2">
            <span className="text-white w-24">{skill}</span>
            {[60,50,40].map(val => (
              <button
                key={val}
                onClick={() => toggle(skill,val)}
                disabled={chosen[skill] !== val && countValue(val) >=2}
                className={`px-2 py-1 rounded ${chosen[skill]===val ? 'bg-gold-500 text-slate-900':'bg-slate-600 text-white'} disabled:opacity-50`}
              >{val}</button>
            ))}
          </div>
        ))}
      </div>
      <button onClick={handleCreate} className="px-4 py-2 bg-gold-500 rounded text-slate-900 font-bold">Create</button>
    </div>
  )
}

export default CreateCharacter
