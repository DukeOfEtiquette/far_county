import React from 'react'

interface Props {
  lore: string[]
}

const LoreList: React.FC<Props> = ({ lore }) => (
  <div>
    <h3 className="text-lg font-bold mt-4 text-slate-900 dark:text-white">Lore</h3>
    {lore.length > 0 ? (
      <ul className="list-disc list-inside text-slate-900 dark:text-white">
        {lore.map(item => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    ) : (
      <p className="text-slate-900 dark:text-white">None</p>
    )}
  </div>
)

export default LoreList
