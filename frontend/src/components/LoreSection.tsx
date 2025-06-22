import React from 'react'
import { Theme } from '../hooks/useTheme'

interface Props {
  lore: string[]
  loreInput: string
  onLoreInputChange: (v: string) => void
  addLore: () => void
  theme: Theme
}

const textClasses: Record<Theme, string> = {
  dark: 'text-white',
  western: 'text-amberlite',
  light: 'text-gray-900',
}
const bgClasses: Record<Theme, string> = {
  dark: 'bg-gray-700',
  western: 'bg-charred',
  light: 'bg-gray-200',
}

const LoreSection: React.FC<Props> = ({ lore, loreInput, onLoreInputChange, addLore, theme }) => (
  <div className="space-y-2">
    <h3 className={`font-bold ${textClasses[theme]}`}>Lore</h3>
    <div className="flex space-x-2">
      <input
        className={`flex-1 p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
        placeholder="Add lore"
        value={loreInput}
        onChange={e => onLoreInputChange(e.target.value)}
      />
      <button onClick={addLore} className={`px-3 py-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}>
        Add
      </button>
    </div>
    {lore.length > 0 && (
      <ul className={`list-disc list-inside ${textClasses[theme]}`}>
        {lore.map(item => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )}
  </div>
)

export default LoreSection
