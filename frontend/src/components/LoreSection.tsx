import React from 'react'
import useTheme from '../hooks/useTheme'

interface Props {
  lore: string[]
  loreInput: string
  onLoreInputChange: (v: string) => void
  addLore: () => void
}

const LoreSection: React.FC<Props> = ({ lore, loreInput, onLoreInputChange, addLore }) => {
  const { theme } = useTheme()
  return (
  <div className="space-y-2" data-theme={theme}>
    <h3 className="font-bold text-amberlite">Lore</h3>
    <div className="flex space-x-2">
      <input
        className="flex-1 p-2 rounded bg-charred text-amberlite"
        placeholder="Add lore"
        value={loreInput}
        onChange={e => onLoreInputChange(e.target.value)}
      />
      <button onClick={addLore} className="px-3 py-2 bg-bronze rounded text-amberlite">
        Add
      </button>
    </div>
    {lore.length > 0 && (
      <ul className="list-disc list-inside text-amberlite">
        {lore.map(item => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )}
  </div>
  )
}

export default LoreSection
