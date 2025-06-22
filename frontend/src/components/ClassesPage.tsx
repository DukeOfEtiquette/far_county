import React from 'react'
import { classes } from '../constants/defaultData'
import AbilityList from './AbilityList'
import SpellList from './SpellList'
import useTheme, { Theme } from '../hooks/useTheme'

const cardClasses: Record<Theme, string> = {
  dark: 'bg-gray-800 border-gray-700 text-white',
  western: 'bg-charred border-bronze text-amberlite',
  light: 'bg-white border-gray-300 text-gray-900',
}

const ClassesPage: React.FC = () => {
  const { theme } = useTheme()

  return (
    <div className="space-y-8">
      {classes.map(cls => (
        <section
          key={cls.name}
          className={`space-y-2 p-4 border rounded-lg ${cardClasses[theme]}`}
        >
          <h2 className="text-xl font-bold">{cls.name}</h2>
          <AbilityList abilities={cls.abilities} />
          <SpellList spells={cls.spells} />
        </section>
      ))}
    </div>
  )
}

export default ClassesPage
