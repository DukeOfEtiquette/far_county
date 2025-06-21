import React from 'react'
import { classes } from '../constants/defaultData'
import AbilityList from './AbilityList'
import SpellList from './SpellList'

const ClassesPage: React.FC = () => (
  <div className="space-y-8">
    {classes.map(cls => (
      <section
        key={cls.name}
        className="space-y-2 p-4 border rounded-lg bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600"
      >
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">{cls.name}</h2>
        <AbilityList abilities={cls.abilities} />
        <SpellList spells={cls.spells} />
      </section>
    ))}
  </div>
)

export default ClassesPage
