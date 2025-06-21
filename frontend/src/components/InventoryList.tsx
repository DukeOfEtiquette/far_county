import React from 'react'
import { InventoryItem } from '../types'

interface Props {
  items: InventoryItem[]
}

const InventoryList: React.FC<Props> = ({ items }) => (
  <div>
    <h3 className="text-lg text-teal-300 font-display mt-4">Inventory</h3>
    {items.length > 0 ? (
      <ul className="list-disc list-inside text-gray-100">
        {items.map(it => (
          <li key={typeof it === 'string' ? it : it.name}>
            {typeof it === 'string' ? it : `${it.name}${it.low ? ' (Low)' : ''}`}
          </li>
        ))}
      </ul>
    ) : (
      <p className="text-gray-200">None</p>
    )}
  </div>
)

export default InventoryList
