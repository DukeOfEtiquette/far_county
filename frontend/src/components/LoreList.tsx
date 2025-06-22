import React from 'react'
import useTheme from '../hooks/useTheme'

interface Props {
  lore: string[]
}

const LoreList: React.FC<Props> = ({ lore }) => {
  const { theme } = useTheme()
  return (
    <div data-theme={theme}>
      <h3 className="text-lg font-bold mt-4 text-amberlite">Lore</h3>
      {lore.length > 0 ? (
        <ul className="list-disc list-inside text-amberlite">
          {lore.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="text-amberlite">None</p>
      )}
    </div>
  )
}

export default LoreList
