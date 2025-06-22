import React from 'react'

interface Props {
  value: string
  onChange: (v: string) => void
}

const NameInput: React.FC<Props> = ({ value, onChange }) => (
  <input
    className="w-full p-2 rounded theme-surface theme-text"
    placeholder="Name"
    value={value}
    onChange={e => onChange(e.target.value)}
  />
)

export default NameInput
