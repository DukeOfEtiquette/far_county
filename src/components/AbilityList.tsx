import React from 'react'

interface Props {
  abilities: string[]
}

const AbilityList: React.FC<Props> = ({ abilities }) => (
  <div>
    <h3 className="text-lg text-white font-bold mt-4">Abilities</h3>
    {abilities.length > 0 ? (
      <ul className="list-disc list-inside text-white">
        {abilities.map(a => (
          <li key={a}>{a}</li>
        ))}
      </ul>
    ) : (
      <p className="text-white">None</p>
    )}
  </div>
)

export default AbilityList
