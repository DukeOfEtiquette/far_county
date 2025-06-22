import React from 'react'

interface Props {
  lore: string[]
  loreInput: string
  onLoreInputChange: (v: string) => void
  addLore: () => void
}

const LoreSection: React.FC<Props> = ({ lore, loreInput, onLoreInputChange, addLore }) => (
  <div className="space-y-2">
    <h3 className="font-bold theme-text">Lore</h3>
    <div className="flex space-x-2">
      <input
        className="flex-1 p-2 rounded theme-surface theme-text"
        placeholder="Add lore"
        value={loreInput}
        onChange={e => onLoreInputChange(e.target.value)}
      />
      <button onClick={addLore} className="px-3 py-2 bg-bronze rounded theme-text">
        Add
      </button>
    </div>
    {lore.length > 0 && (
      <ul className="list-disc list-inside theme-text">
        {lore.map(item => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )}
  </div>
)

export default LoreSection
