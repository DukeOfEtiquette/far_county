import React from 'react'
import { classes } from '../constants/defaultData'
import AbilityList from './AbilityList'
import SpellList from './SpellList'

const ClassesPage: React.FC = () => (
  <div className="space-y-8">
    {classes.map(cls => (
      <section
        key={cls.name}
        className="space-y-2 p-4 border border-slate-600 rounded-lg bg-slate-800"
      >
        <h2 className="text-xl text-white font-bold">{cls.name}</h2>
        <AbilityList abilities={cls.abilities} />
        <SpellList spells={cls.spells} />
      </section>
    ))}
  </div>
)

export default ClassesPage
