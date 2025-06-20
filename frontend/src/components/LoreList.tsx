import React from 'react'

interface Props {
  lore: string[]
}

const LoreList: React.FC<Props> = ({ lore }) => (
  <div>
    <h3 className="text-lg text-white font-bold mt-4">Lore</h3>
    {lore.length > 0 ? (
      <ul className="list-disc list-inside text-white">
        {lore.map(item => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    ) : (
      <p className="text-white">None</p>
    )}
  </div>
)

export default LoreList
