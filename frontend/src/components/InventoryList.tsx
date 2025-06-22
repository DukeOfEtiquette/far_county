import React from 'react'
import { InventoryItem } from '../types'

interface Props {
  items: InventoryItem[]
}

const InventoryList: React.FC<Props> = ({ items }) => (
  <div>
    <h3 className="text-lg font-bold mt-4 theme-text">Inventory</h3>
    {items.length > 0 ? (
      <ul className="list-disc list-inside theme-text">
        {items.map(it => (
          <li key={typeof it === 'string' ? it : it.name}>
            {typeof it === 'string' ? it : `${it.name}${it.low ? ' (Low)' : ''}`}
          </li>
        ))}
      </ul>
    ) : (
      <p className="theme-text">None</p>
    )}
  </div>
)

export default InventoryList
