import React from 'react'
import { Character } from '../types'
import SkillList from './SkillList'
import AbilityList from './AbilityList'
import InventoryList from './InventoryList'
import SpellList from './SpellList'
import LoreList from './LoreList'

interface Props {
  character: Character
  onUpdate: (c: Character) => void
}

const CharacterSheet: React.FC<Props> = ({ character, onUpdate }) => (
  <div className="space-y-4">
    <h2 className="text-2xl text-white font-bold">
      {character.name} – Level {character.level} {character.class.name}
    </h2>
    <p className="text-white">HP: {character.hp} | Dodge: {character.dodge} | Guard: {character.guard}</p>
    <SkillList character={character} onUpdate={onUpdate} />
    <AbilityList abilities={character.abilities} />
    <InventoryList items={character.inventory} />
    <SpellList spells={character.spells} />
    <LoreList lore={character.lore} />
  </div>
)

export default CharacterSheet
