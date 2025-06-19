import { useState } from 'react'
import { generateCharacter } from '../utils/character'
import { Character } from '../types/character'

interface Props {
  onCreate: (c: Character) => void
  onClose: () => void
}

export default function CharacterForm({ onCreate, onClose }: Props) {
  const [name, setName] = useState('')
  const [clazz, setClazz] = useState('Adventurer')
  const [lore, setLore] = useState('')

  const submit = () => {
    if (!name) return
    const char = generateCharacter(name, clazz, lore)
    onCreate(char)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
      <div className="glass-card p-6 w-full max-w-md space-y-4">
        <h2 className="text-xl font-bold text-white">Create Character</h2>
        <input
          className="w-full p-2 rounded bg-slate-700 text-white"
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          className="w-full p-2 rounded bg-slate-700 text-white"
          placeholder="Class"
          value={clazz}
          onChange={e => setClazz(e.target.value)}
        />
        <input
          className="w-full p-2 rounded bg-slate-700 text-white"
          placeholder="Lore"
          value={lore}
          onChange={e => setLore(e.target.value)}
        />
        <div className="flex justify-end space-x-2">
          <button onClick={onClose} className="px-4 py-2 text-slate-300 hover:text-white">Cancel</button>
          <button onClick={submit} className="px-4 py-2 bg-gold-500 text-slate-900 rounded">Create</button>
        </div>
      </div>
    </div>
  )
}
