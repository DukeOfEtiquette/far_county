import React from 'react'

interface Props {
  skills: string[]
  selected: Record<string, number>
  onToggle: (skill: string, val: number) => void
}

const SkillSelector: React.FC<Props> = ({ skills, selected, onToggle }) => {
  const count = (val: number) =>
    Object.values(selected).filter(v => v === val).length

  return (
    <div className="grid grid-cols-2 gap-2">
      {skills.map(skill => (
        <div key={skill} className="flex items-center space-x-2">
          <span className="text-white w-24">{skill}</span>
          {[60, 50, 40].map(val => (
            <button
              key={val}
              onClick={() => onToggle(skill, val)}
              disabled={selected[skill] !== val && count(val) >= 2}
              className={`px-2 py-1 rounded ${
                selected[skill] === val
                  ? 'bg-teal-500 text-gray-900'
                  : 'bg-indigo-700 text-gray-100'
              } disabled:opacity-50`}
            >
              {val}
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}

export default SkillSelector
