import React, { useState } from 'react'
import { COMBAT_TOOLS } from '../constants/combatTools'

interface Props { items: string[]; onChange: (items: string[]) => void }

const InventorySelector: React.FC<Props> = ({ items, onChange }) => {
  const [mode, setMode] = useState<'combat' | 'sundry'>('combat')
  const [tool, setTool] = useState(COMBAT_TOOLS[0])
  const [text, setText] = useState('')
  const add = () => {
    const item = mode === 'combat' ? tool : text.trim()
    if (!item || items.length >= 10) return
    onChange([...items, item])
    setText('')
  }
  return (
    <div className="space-y-2">
      <h3 className="text-white font-bold">Inventory ({items.length}/10)</h3>
      {items.length > 0 && (
        <ul className="list-disc list-inside text-white">
          {items.map((it, i) => (
            <li key={i}>{it} <button onClick={() => onChange(items.filter((_, idx) => idx !== i))} className="ml-1 text-red-500">x</button></li>
          ))}
        </ul>
      )}
      <div className="flex space-x-2">
        <select data-testid="mode-select" className="p-2 rounded bg-slate-700 text-white" value={mode} onChange={e => setMode(e.target.value as 'combat' | 'sundry')}> 
          <option value="combat">Combat Tool</option>
          <option value="sundry">Sundry</option>
        </select>
        {mode === 'combat' ? (
          <select data-testid="tool-select" className="flex-1 p-2 rounded bg-slate-700 text-white" value={tool} onChange={e => setTool(e.target.value)}>
            {COMBAT_TOOLS.map(t => (<option key={t}>{t}</option>))}
          </select>
        ) : (
          <input data-testid="sundry-input" className="flex-1 p-2 rounded bg-slate-700 text-white" placeholder="Sundry item" value={text} onChange={e => setText(e.target.value)} />
        )}
        <button onClick={add} disabled={items.length >= 10} className="px-3 py-2 bg-slate-600 rounded text-white disabled:opacity-50">Add</button>
      </div>
    </div>
  )
}

export default InventorySelector
