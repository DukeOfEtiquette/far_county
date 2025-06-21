import React from 'react'

interface Props {
  value: string
  onChange: (v: string) => void
}

const NameInput: React.FC<Props> = ({ value, onChange }) => (
  <input
    className="w-full p-2 rounded bg-slate-700 text-gray-100"
    placeholder="Name"
    value={value}
    onChange={e => onChange(e.target.value)}
  />
)

export default NameInput
