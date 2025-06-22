import React from 'react'
import { InventoryItem } from '../types'
import useTheme from '../hooks/useTheme'

interface Props {
  items: InventoryItem[]
}

const InventoryList: React.FC<Props> = ({ items }) => {
  const { theme } = useTheme()
  return (
    <div data-theme={theme}>
      <h3 className="text-lg font-bold mt-4 text-amberlite">Inventory</h3>
      {items.length > 0 ? (
        <ul className="list-disc list-inside text-amberlite">
          {items.map(it => (
            <li key={typeof it === 'string' ? it : it.name}>
              {typeof it === 'string' ? it : `${it.name}${it.low ? ' (Low)' : ''}`}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-amberlite">None</p>
      )}
    </div>
  )
}

export default InventoryList
