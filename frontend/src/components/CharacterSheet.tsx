import React from 'react'
import { Character } from '../types'
import SkillList from './SkillList'
import AbilityList from './AbilityList'
import InventorySelector from './InventorySelector'
import SpellSelector from './SpellSelector'
import LoreList from './LoreList'

interface Props {
  character: Character
  onUpdate: (c: Character) => void
}

const CharacterSheet: React.FC<Props> = ({ character, onUpdate }) => {
  const increment = () => {
    const sessions = character.sessions + 1
    const hp = Math.min(25, 8 + sessions)
    onUpdate({ ...character, sessions, hp })
  }

  const addWound = () =>
    onUpdate({ ...character, wounds: character.wounds + 1 })

  const healWound = () =>
    onUpdate({ ...character, wounds: Math.max(0, character.wounds - 1) })

  const addDamage = () =>
    onUpdate({ ...character, damage: character.damage + 1 })

  const healDamage = () =>
    onUpdate({ ...character, damage: Math.max(0, character.damage - 1) })

  return (
    <div className="space-y-4">
      <h2 className="text-2xl text-white font-bold">
        {character.name} – Level {character.level} {character.class.name}
      </h2>
      <p className="text-white">
        HP: {character.hp - character.wounds - character.damage}/{character.hp} | Wounds: {character.wounds} | Damage: {character.damage} | Dodge: {character.dodge} | Guard: {character.guard}
      </p>
      <div className="flex items-center space-x-2">
        <button onClick={healWound} className="px-2 py-1 bg-county-700 hover:bg-county-600 rounded text-white transition-colors">-1 Wound</button>
        <button onClick={addWound} className="px-2 py-1 bg-county-700 hover:bg-county-600 rounded text-white transition-colors">+1 Wound</button>
        <button onClick={healDamage} className="px-2 py-1 bg-county-700 hover:bg-county-600 rounded text-white transition-colors">-1 Damage</button>
        <button onClick={addDamage} className="px-2 py-1 bg-county-700 hover:bg-county-600 rounded text-white transition-colors">+1 Damage</button>
      </div>
      <div className="flex items-center space-x-2">
        <span className="text-white">Sessions: {character.sessions}</span>
        <button
          onClick={increment}
          className="px-2 py-1 bg-county-700 hover:bg-county-600 rounded text-white transition-colors"
        >
          +1
        </button>
      </div>
      <SkillList character={character} onUpdate={onUpdate} />
      <AbilityList abilities={character.abilities} />
      <InventorySelector
        items={character.inventory}
        onChange={inv => onUpdate({ ...character, inventory: inv })}
      />
      <SpellSelector
        spells={character.spells}
        onChange={sp => onUpdate({ ...character, spells: sp })}
      />
      <LoreList lore={character.lore} />
    </div>
  )
}

export default CharacterSheet
