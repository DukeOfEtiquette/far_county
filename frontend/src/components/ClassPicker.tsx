import React from 'react'
import type { CharacterClass } from '../types'

interface Props {
  value: string
  classes: CharacterClass[]
  onChange: (c: string) => void
}

const ClassPicker: React.FC<Props> = ({ value, classes, onChange }) => (
  <select
    className="w-full p-2 rounded bg-slate-700 text-gray-100"
    value={value}
    onChange={e => onChange(e.target.value)}
  >
    {classes.map(c => (
      <option key={c.name}>{c.name}</option>
    ))}
  </select>
)

export default ClassPicker
