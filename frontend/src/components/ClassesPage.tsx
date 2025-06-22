import React from 'react'
import { classes } from '../constants/defaultData'
import AbilityList from './AbilityList'
import SpellList from './SpellList'
import { Theme } from '../hooks/useTheme'
import { CARD_THEME_CLASSES } from '../constants/theme'

interface Props {
  theme: Theme
}
const themeClasses: Record<Theme, string> = CARD_THEME_CLASSES

const ClassesPage: React.FC<Props> = ({ theme }) => (
  <div className="space-y-8">
    {classes.map(cls => (
      <section
        key={cls.name}
        className={`space-y-2 p-4 border rounded-lg ${themeClasses[theme]}`}
      >
        <h2 className="text-xl font-bold">{cls.name}</h2>
        <AbilityList abilities={cls.abilities} />
        <SpellList spells={cls.spells} />
      </section>
    ))}
  </div>
)

export default ClassesPage
