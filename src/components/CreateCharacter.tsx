import React, { useState } from 'react'
import { Character } from '../types'
import { baseSkills, classes } from '../constants/defaultData'
import { generateCharacter } from '../utils/generateCharacter'
import NameInput from './NameInput'
import ClassPicker from './ClassPicker'
import SkillSelector from './SkillSelector'

interface Props {
  onCreate: (c: Character) => void
}

const CreateCharacter: React.FC<Props> = ({ onCreate }) => {
  const [name, setName] = useState('')
  const [clsName, setClsName] = useState(classes[0].name)
  const [chosen, setChosen] = useState<Record<string, number>>({})

  const toggle = (skill: string, val: number) =>
    setChosen(p => ({ ...p, [skill]: p[skill] === val ? 20 : val }))

  const handleCreate = () => {
    const char = generateCharacter(name, clsName, chosen)
    if (!char) return

    onCreate(char)
    setName('')
    setChosen({})
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl text-white font-bold">Create Character</h2>
      <NameInput value={name} onChange={setName} />
      <ClassPicker value={clsName} classes={classes} onChange={setClsName} />
      <p className="text-white">Pick 2 skills at 60, 2 at 50, 2 at 40</p>
      <SkillSelector skills={baseSkills} selected={chosen} onToggle={toggle} />
      <button onClick={handleCreate} className="px-4 py-2 bg-gold-500 rounded text-slate-900 font-bold">Create</button>
    </div>
  )
}

export default CreateCharacter
