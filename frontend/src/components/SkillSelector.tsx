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
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {skills.map(skill => (
        <div
          key={skill}
          className="grid grid-cols-[1fr_auto_auto_auto] items-center gap-2"
        >
          <span className="text-slate-900 dark:text-white">{skill}</span>
          {[60, 50, 40].map(val => (
            <button
              key={val}
              onClick={() => onToggle(skill, val)}
              disabled={selected[skill] !== val && count(val) >= 2}
              className={`w-12 px-2 py-1 text-center rounded ${
                selected[skill] === val
                  ? 'bg-gold-500 text-slate-900'
                  : 'bg-slate-300 dark:bg-slate-600 text-slate-900 dark:text-white'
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
