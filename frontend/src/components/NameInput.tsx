import React from 'react'
import useTheme from '../hooks/useTheme'

interface Props {
  value: string
  onChange: (v: string) => void
}

const NameInput: React.FC<Props> = ({ value, onChange }) => {
  const { theme } = useTheme()
  return (
    <input
      data-theme={theme}
      className="w-full p-2 rounded bg-charred text-amberlite"
      placeholder="Name"
      value={value}
      onChange={e => onChange(e.target.value)}
    />
  )
}

export default NameInput
