import React from 'react'
import { Theme } from '../hooks/useTheme'

interface Props {
  skills: string[]
  selected: Record<string, number>
  onToggle: (skill: string, val: number) => void
  theme: Theme
}

const textClasses: Record<Theme, string> = {
  dark: 'text-white',
  western: 'text-amberlite',
  light: 'text-gray-900',
}

const buttonInactive: Record<Theme, string> = {
  dark: 'bg-gray-700 text-white',
  western: 'bg-bronze text-amberlite',
  light: 'bg-gray-200 text-gray-900',
}

const SkillSelector: React.FC<Props> = ({ skills, selected, onToggle, theme }) => {
  const count = (val: number) =>
    Object.values(selected).filter(v => v === val).length

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {skills.map(skill => (
        <div key={skill} className="flex items-center justify-between">
          <span className={`${textClasses[theme]} mr-2`}>{skill}</span>
          <div className="flex space-x-2">
            {[60, 50, 40].map(val => (
              <button
                key={val}
                onClick={() => onToggle(skill, val)}
                disabled={selected[skill] !== val && count(val) >= 2}
                className={`px-2 py-1 rounded ${
                  selected[skill] === val
                    ? 'bg-gold-500 text-charred'
                    : buttonInactive[theme]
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
