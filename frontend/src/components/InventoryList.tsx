import React from 'react'
import { InventoryItem } from '../types'
import { Theme } from '../hooks/useTheme'

interface Props {
  items: InventoryItem[]
  theme: Theme
}

const textClasses: Record<Theme, string> = {
  dark: 'text-white',
  western: 'text-amberlite',
  light: 'text-gray-900',
}

const InventoryList: React.FC<Props> = ({ items, theme }) => (
  <div>
    <h3 className={`text-lg font-bold mt-4 ${textClasses[theme]}`}>Inventory</h3>
    {items.length > 0 ? (
      <ul className={`list-disc list-inside ${textClasses[theme]}`}>
        {items.map(it => (
          <li key={typeof it === 'string' ? it : it.name}>
            {typeof it === 'string' ? it : `${it.name}${it.low ? ' (Low)' : ''}`}
          </li>
        ))}
      </ul>
    ) : (
      <p className={textClasses[theme]}>None</p>
    )}
  </div>
)

export default InventoryList
