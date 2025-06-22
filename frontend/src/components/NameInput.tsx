import React from 'react'
import { Theme } from '../hooks/useTheme'

interface Props {
  value: string
  onChange: (v: string) => void
  theme: Theme
}

const bgClasses: Record<Theme, string> = {
  dark: 'bg-gray-700 text-white',
  western: 'bg-charred text-amberlite',
  light: 'bg-gray-200 text-gray-900',
}

const NameInput: React.FC<Props> = ({ value, onChange, theme }) => (
  <input
    className={`w-full p-2 rounded ${bgClasses[theme]}`}
    placeholder="Name"
    value={value}
    onChange={e => onChange(e.target.value)}
  />
)

export default NameInput
