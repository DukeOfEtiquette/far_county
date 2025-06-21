import React from 'react'
import { classes } from '../constants/defaultData'
import AbilityList from './AbilityList'
import InventoryList from './InventoryList'
import SpellList from './SpellList'
import LoreList from './LoreList'

const ClassesPage: React.FC = () => (
  <div className="space-y-8">
    {classes.map(cls => (
      <section key={cls.name} className="space-y-2">
        <h2 className="text-xl text-white font-bold">{cls.name}</h2>
        {Object.keys(cls.skillBonuses).length > 0 && (
          <p className="text-white">
            {Object.entries(cls.skillBonuses)
              .map(([skill, bonus]) => `${skill} +${bonus}`)
              .join(', ')}
          </p>
        )}
        <AbilityList abilities={cls.abilities} />
        <InventoryList items={cls.inventory} />
        <SpellList spells={cls.spells} />
        <LoreList lore={cls.lore} />
      </section>
    ))}
  </div>
)

export default ClassesPage
