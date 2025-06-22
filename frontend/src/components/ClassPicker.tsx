import React from 'react'
import type { CharacterClass } from '../types'
import { Theme } from '../hooks/useTheme'

interface Props {
  value: string
  classes: CharacterClass[]
  onChange: (c: string) => void
  theme: Theme
}

const bgClasses: Record<Theme, string> = {
  dark: 'bg-gray-700 text-white',
  western: 'bg-charred text-amberlite',
  light: 'bg-gray-200 text-gray-900',
}

const ClassPicker: React.FC<Props> = ({ value, classes, onChange, theme }) => (
  <select
    className={`w-full p-2 rounded ${bgClasses[theme]}`}
    value={value}
    onChange={e => onChange(e.target.value)}
  >
    {classes.map(c => (
      <option key={c.name}>{c.name}</option>
    ))}
  </select>
)

export default ClassPicker
