import React, { useState } from 'react'
import useTheme from '../hooks/useTheme'

interface Props {
  rating: number
  onSave: (v: number) => void
}

const SkillRating: React.FC<Props> = ({ rating, onSave }) => {
  const { theme } = useTheme()
  const [editing, setEditing] = useState(false)
  const [value, setValue] = useState(String(rating))

  const save = () => {
    const trimmed = value.trim()
    onSave(trimmed === '' ? rating : parseInt(trimmed, 10))
    setEditing(false)
  }

  return editing ? (
    <input
      data-theme={theme}
      className="w-12 text-center rounded"
      value={value}
      autoFocus
      onChange={e => setValue(e.target.value)}
      onKeyDown={e => e.key === 'Enter' && (e.target as HTMLInputElement).blur()}
      onBlur={save}
    />
  ) : (
    <span
      data-theme={theme}
      className="text-gold-400 w-12 text-center cursor-pointer"
      onClick={() => setEditing(true)}
    >
      {rating}%
    </span>
  )
}

export default SkillRating
