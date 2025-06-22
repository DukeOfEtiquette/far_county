import React from 'react'
import useTheme from '../hooks/useTheme'

interface Props {
  skills: string[]
  selected: Record<string, number>
  onToggle: (skill: string, val: number) => void
}

const SkillSelector: React.FC<Props> = ({ skills, selected, onToggle }) => {
  const { theme } = useTheme()
  const count = (val: number) =>
    Object.values(selected).filter(v => v === val).length

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2" data-theme={theme}>
      {skills.map(skill => (
        <div key={skill} className="flex items-center justify-between">
          <span className="text-amberlite mr-2">{skill}</span>
          <div className="flex space-x-2">
            {[60, 50, 40].map(val => (
              <button
                key={val}
                onClick={() => onToggle(skill, val)}
                disabled={selected[skill] !== val && count(val) >= 2}
                className={`px-2 py-1 rounded ${
                  selected[skill] === val
                    ? 'bg-gold-500 text-charred'
                    : 'bg-bronze text-amberlite'
                } disabled:opacity-50`}
              >
                {val}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default SkillSelector
