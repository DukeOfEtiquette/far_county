import React from 'react'

interface Props {
  value: string
  onChange: (v: string) => void
}

const NameInput: React.FC<Props> = ({ value, onChange }) => (
  <input
    className="w-full p-2 rounded bg-white text-slate-900 dark:bg-slate-700 dark:text-white"
    placeholder="Name"
    value={value}
    onChange={e => onChange(e.target.value)}
  />
)

export default NameInput
