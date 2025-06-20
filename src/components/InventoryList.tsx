import React from 'react'
import { InventoryItem } from '../types'

interface Props {
  items: InventoryItem[]
}

const InventoryList: React.FC<Props> = ({ items }) => (
  <div>
    <h3 className="text-lg text-white font-bold mt-4">Inventory</h3>
    {items.length > 0 ? (
      <ul className="list-disc list-inside text-white">
        {items.map(i => (
          <li key={i.name}>{i.name}{i.low && ' (Low)'} </li>
        ))}
      </ul>
    ) : (
      <p className="text-white">None</p>
    )}
  </div>
)

export default InventoryList
