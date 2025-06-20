import React from 'react'

interface Props {
  spells: string[]
}

const SpellList: React.FC<Props> = ({ spells }) => (
  <div>
    <h3 className="text-lg text-white font-bold mt-4">Spells</h3>
    {spells.length > 0 ? (
      <ul className="list-disc list-inside text-white">
        {spells.map(s => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    ) : (
      <p className="text-white">None</p>
    )}
  </div>
)

export default SpellList
