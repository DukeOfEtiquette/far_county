import React from 'react'
import type { CharacterClass } from '../types'
import useTheme from '../hooks/useTheme'

interface Props {
  value: string
  classes: CharacterClass[]
  onChange: (c: string) => void
}

const ClassPicker: React.FC<Props> = ({ value, classes, onChange }) => {
  const { theme } = useTheme()
  return (
    <select
      data-theme={theme}
      className="w-full p-2 rounded bg-charred text-amberlite"
      value={value}
      onChange={e => onChange(e.target.value)}
    >
      {classes.map(c => (
        <option key={c.name}>{c.name}</option>
      ))}
    </select>
  )
}

export default ClassPicker
